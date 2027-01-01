// Publishes infra/cloudfront/redirectWww.js and connects it to the site's CloudFront distribution.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const FUNCTION_NAME = "redirect-www";
const FUNCTION_FILE = fileURLToPath(new URL("../infra/cloudfront/redirectWww.js", import.meta.url));
const FUNCTION_CONFIG = { Comment: "Sends www to the main address", Runtime: "cloudfront-js-2.0" };
const VIEWER_REQUEST = "viewer-request";
const MAIN_HOST = "noel-wilson.co.uk";
const TEST_PATH = "/blog/";

const listOf = (items) => ({ Quantity: items.length, Items: items });

/** Returns the behaviour with the function connected, or throws if something else is in its place. */
const connectToBehaviour = (behaviour, functionArn) => {
  const functions = behaviour.FunctionAssociations?.Items ?? [];
  const lambdas = behaviour.LambdaFunctionAssociations?.Items ?? [];
  const current = [...functions, ...lambdas].find((each) => each.EventType === VIEWER_REQUEST);
  if (!current) {
    const association = { EventType: VIEWER_REQUEST, FunctionARN: functionArn };
    return { ...behaviour, FunctionAssociations: listOf([...functions, association]) };
  }

  const currentArn = current.FunctionARN ?? current.LambdaFunctionARN;
  if (currentArn.endsWith(`:function/${FUNCTION_NAME}`)) return behaviour;
  throw new Error(
    `${currentArn} already runs on viewer requests, and only one function can. Combine it with ${FUNCTION_NAME} first.`
  );
};

export const connectFunction = (config, functionArn) => {
  const others = config.CacheBehaviors?.Items ?? [];
  return {
    ...config,
    DefaultCacheBehavior: connectToBehaviour(config.DefaultCacheBehavior, functionArn),
    ...(others.length > 0 && {
      CacheBehaviors: listOf(others.map((each) => connectToBehaviour(each, functionArn))),
    }),
  };
};

const findDraftETag = (aws) => {
  try {
    return aws("describe-function", { name: FUNCTION_NAME, stage: "DEVELOPMENT" }).ETag;
  } catch (error) {
    if (String(error.message).includes("NoSuchFunctionExists")) return undefined;
    throw error;
  }
};

const saveDraft = (aws) => {
  const currentETag = findDraftETag(aws);
  const options = {
    name: FUNCTION_NAME,
    "function-config": FUNCTION_CONFIG,
    "function-code": `fileb://${FUNCTION_FILE}`,
  };
  return currentETag
    ? aws("update-function", { ...options, "if-match": currentETag }).ETag
    : aws("create-function", options).ETag;
};

/** Runs the draft in CloudFront for one host and returns what it would do with the visit. */
const runDraft = (aws, etag, host) => {
  const event = {
    version: "1.0",
    context: { eventType: VIEWER_REQUEST },
    viewer: { ip: "192.0.2.1" },
    request: {
      method: "GET",
      uri: TEST_PATH,
      querystring: { q: { value: "a%20b" } },
      headers: { host: { value: host } },
      cookies: {},
    },
  };
  const { TestResult } = aws("test-function", {
    name: FUNCTION_NAME,
    "if-match": etag,
    stage: "DEVELOPMENT",
    "event-object": event,
  });
  if (TestResult.FunctionErrorMessage) {
    throw new Error(`The function failed for ${host}: ${TestResult.FunctionErrorMessage}`);
  }
  return JSON.parse(TestResult.FunctionOutput);
};

const checkDraft = (aws, etag) => {
  const main = runDraft(aws, etag, MAIN_HOST);
  if (main.request?.uri !== TEST_PATH) {
    throw new Error(`The function should leave ${MAIN_HOST} alone, but returned ${JSON.stringify(main)}`);
  }
  const www = runDraft(aws, etag, `www.${MAIN_HOST}`);
  const location = www.response?.headers?.location?.value;
  if (www.response?.statusCode !== 301 || location !== `https://${MAIN_HOST}${TEST_PATH}?q=a%20b`) {
    throw new Error(`The function should redirect www.${MAIN_HOST}, but returned ${JSON.stringify(www)}`);
  }
};

export const deployWwwRedirect = ({ aws, distributionId }) => {
  if (!distributionId) throw new Error("DISTRIBUTION_ID is not set");
  const readDistribution = () => aws("get-distribution-config", { id: distributionId });

  // stop before changing anything if another function is in the way
  connectFunction(readDistribution().DistributionConfig, FUNCTION_NAME);

  const etag = saveDraft(aws);
  checkDraft(aws, etag);
  const published = aws("publish-function", { name: FUNCTION_NAME, "if-match": etag });
  const functionArn = published.FunctionSummary.FunctionMetadata.FunctionARN;

  const { ETag, DistributionConfig } = readDistribution();
  const connectedConfig = connectFunction(DistributionConfig, functionArn);
  if (JSON.stringify(connectedConfig) === JSON.stringify(DistributionConfig)) return;
  aws("update-distribution", {
    id: distributionId,
    "if-match": ETag,
    "distribution-config": connectedConfig,
  });
};

const runAws = (command, options) => {
  const flags = Object.entries(options).flatMap(([name, value]) => [
    `--${name}`,
    typeof value === "string" ? value : JSON.stringify(value),
  ]);
  // the event for test-function is sent as raw JSON, which AWS CLI v2 otherwise expects as base64
  const args = ["cloudfront", command, ...flags, "--output", "json", "--cli-binary-format", "raw-in-base64-out"];
  return JSON.parse(execFileSync("aws", args, { encoding: "utf8" }));
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  deployWwwRedirect({ aws: runAws, distributionId: process.env.DISTRIBUTION_ID });
  process.stdout.write(`${FUNCTION_NAME} is published and connected\n`);
}
