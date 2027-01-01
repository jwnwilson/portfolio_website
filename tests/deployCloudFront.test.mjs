import test from "node:test";
import assert from "node:assert/strict";
import { connectFunction, deployCloudFront } from "../scripts/deployCloudFront.mjs";
import { applySiteSettings } from "../scripts/siteSettings.mjs";

const ARN = "arn:aws:cloudfront::123456789012:function/redirect-www";
const OTHER_ARN = "arn:aws:cloudfront::123456789012:function/something-else";
const NO_FUNCTIONS = { Quantity: 0 };
const connected = (arn) => ({ Quantity: 1, Items: [{ EventType: "viewer-request", FunctionARN: arn }] });

const makeConfig = (functions = NO_FUNCTIONS, extra = {}) => ({
  Comment: "keep me",
  DefaultCacheBehavior: { TargetOriginId: "s3", FunctionAssociations: functions, ...extra },
  CacheBehaviors: { Quantity: 0 },
});

test("connects the function to every behaviour and keeps other settings", () => {
  const config = {
    ...makeConfig(),
    CacheBehaviors: { Quantity: 1, Items: [{ PathPattern: "/images/*" }] },
  };
  const before = structuredClone(config);
  const result = connectFunction(config, ARN);

  assert.deepEqual(result.DefaultCacheBehavior, { TargetOriginId: "s3", FunctionAssociations: connected(ARN) });
  assert.deepEqual(result.CacheBehaviors.Items, [
    { PathPattern: "/images/*", FunctionAssociations: connected(ARN) },
  ]);
  assert.equal(result.Comment, "keep me");
  assert.deepEqual(config, before);
});

test("keeps a function that runs on responses", () => {
  const onResponse = { EventType: "viewer-response", FunctionARN: OTHER_ARN };
  const result = connectFunction(makeConfig({ Quantity: 1, Items: [onResponse] }), ARN);
  assert.deepEqual(result.DefaultCacheBehavior.FunctionAssociations, {
    Quantity: 2,
    Items: [onResponse, ...connected(ARN).Items],
  });
});

test("refuses to replace a different function or Lambda", () => {
  assert.throws(() => connectFunction(makeConfig(connected(OTHER_ARN)), ARN), /something-else/);
  const lambda = { Quantity: 1, Items: [{ EventType: "viewer-request", LambdaFunctionARN: "my-lambda" }] };
  assert.throws(
    () => connectFunction(makeConfig(NO_FUNCTIONS, { LambdaFunctionAssociations: lambda }), ARN),
    /my-lambda/
  );
});

const REDIRECT = { response: { statusCode: 301, headers: { location: { value: "https://noel-wilson.co.uk/blog/?q=a%20b" } } } };

const makeAws = ({ isNew = false, config = makeConfig(), wwwOutput = REDIRECT } = {}) => {
  const calls = [];
  const replies = {
    "describe-function": () => {
      if (isNew) throw new Error("An error occurred (NoSuchFunctionExists)");
      return { ETag: "old" };
    },
    "create-function": () => ({ ETag: "draft" }),
    "update-function": () => ({ ETag: "draft" }),
    "test-function": ({ "event-object": event }) => ({
      TestResult: {
        FunctionErrorMessage: "",
        FunctionOutput: JSON.stringify(
          event.request.headers.host.value.startsWith("www.") ? wwwOutput : { request: event.request }
        ),
      },
    }),
    "publish-function": () => ({ FunctionSummary: { FunctionMetadata: { FunctionARN: ARN } } }),
    "get-distribution-config": () => ({ ETag: "dist", DistributionConfig: config }),
    "update-distribution": () => ({}),
  };
  const aws = (command, options) => {
    calls.push([command, options]);
    return replies[command](options);
  };
  return { aws, commands: () => calls.map(([command]) => command), calls };
};

test("creates, tests, publishes and connects a new function in that order", () => {
  const { aws, commands, calls } = makeAws({ isNew: true });
  deployCloudFront({ aws, distributionId: "DIST" });
  assert.deepEqual(commands(), [
    "get-distribution-config", "describe-function", "create-function", "test-function", "test-function",
    "publish-function", "get-distribution-config", "update-distribution",
  ]);
  const update = calls.at(-1)[1];
  assert.equal(update["if-match"], "dist");
  assert.deepEqual(update["distribution-config"], connectFunction(applySiteSettings(makeConfig()), ARN));
});

test("leaves the distribution alone when it is already set up", () => {
  const { aws, commands } = makeAws({ config: applySiteSettings(makeConfig(connected(ARN))) });
  deployCloudFront({ aws, distributionId: "DIST" });
  assert.ok(commands().includes("update-function"));
  assert.ok(!commands().includes("update-distribution"));
});

test("never publishes a function that fails its test", () => {
  const { aws, commands } = makeAws({ wwwOutput: { request: {} } });
  assert.throws(() => deployCloudFront({ aws, distributionId: "DIST" }), /www/);
  assert.ok(!commands().includes("publish-function"));
});

test("changes nothing when another function is already connected", () => {
  const { aws, commands } = makeAws({ config: makeConfig(connected(OTHER_ARN)) });
  assert.throws(() => deployCloudFront({ aws, distributionId: "DIST" }), /something-else/);
  assert.deepEqual(commands(), ["get-distribution-config"]);
});

test("reports AWS errors other than a missing function", () => {
  const aws = (command) => {
    if (command === "get-distribution-config") return { ETag: "dist", DistributionConfig: makeConfig() };
    throw new Error("AccessDenied");
  };
  assert.throws(() => deployCloudFront({ aws, distributionId: "DIST" }), /AccessDenied/);
});

test("needs a distribution id", () => {
  assert.throws(() => deployCloudFront({ aws: () => ({}), distributionId: "" }), /DISTRIBUTION_ID/);
});
