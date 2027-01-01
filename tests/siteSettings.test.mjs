import test from "node:test";
import assert from "node:assert/strict";
import { applySiteSettings } from "../scripts/siteSettings.mjs";

const NOT_FOUND = { ResponsePagePath: "/404/index.html", ResponseCode: "404" };
const makeConfig = (extra = {}) => ({
  Comment: "keep me",
  DefaultCacheBehavior: { TargetOriginId: "s3", ViewerProtocolPolicy: "allow-all", Compress: false },
  CacheBehaviors: { Quantity: 0 },
  CustomErrorResponses: { Quantity: 0 },
  ...extra,
});

test("switches visitors to https and compresses every behaviour", () => {
  const behaviour = { PathPattern: "/images/*", ViewerProtocolPolicy: "allow-all", Compress: false };
  const result = applySiteSettings(makeConfig({ CacheBehaviors: { Quantity: 1, Items: [behaviour] } }));

  assert.deepEqual(result.DefaultCacheBehavior, {
    TargetOriginId: "s3", ViewerProtocolPolicy: "redirect-to-https", Compress: true,
  });
  assert.deepEqual(result.CacheBehaviors, {
    Quantity: 1,
    Items: [{ PathPattern: "/images/*", ViewerProtocolPolicy: "redirect-to-https", Compress: true }],
  });
  assert.equal(result.Comment, "keep me");
});

test("keeps a behaviour that only allows https", () => {
  const result = applySiteSettings(makeConfig({ DefaultCacheBehavior: { ViewerProtocolPolicy: "https-only" } }));
  assert.equal(result.DefaultCacheBehavior.ViewerProtocolPolicy, "https-only");
});

test("shows the not found page with a 404 status for missing pages", () => {
  const { Quantity, Items } = applySiteSettings(makeConfig()).CustomErrorResponses;
  assert.equal(Quantity, 2);
  assert.deepEqual(Items.map((each) => each.ErrorCode), [403, 404]);
  Items.forEach((each) => assert.deepEqual({ ...each, ...NOT_FOUND }, each));
});

test("replaces the home page response but keeps other error responses", () => {
  const homePage = { ErrorCode: 404, ResponsePagePath: "/index.html", ResponseCode: "200", ErrorCachingMinTTL: 300 };
  const serverError = { ErrorCode: 500, ResponsePagePath: "", ResponseCode: "", ErrorCachingMinTTL: 5 };
  const result = applySiteSettings(
    makeConfig({ CustomErrorResponses: { Quantity: 2, Items: [homePage, serverError] } })
  ).CustomErrorResponses;

  assert.equal(result.Quantity, 3);
  assert.deepEqual(result.Items[0], { ...homePage, ...NOT_FOUND });
  assert.deepEqual(result.Items[1], serverError);
  assert.equal(result.Items[2].ErrorCode, 403);
});

test("changes nothing the second time, and never edits the config it is given", () => {
  const config = makeConfig();
  const before = structuredClone(config);
  const once = applySiteSettings(config);
  assert.deepEqual(config, before);
  assert.deepEqual(applySiteSettings(once), once);
});
