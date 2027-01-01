import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// CloudFront functions can't use exports, so run the file the way CloudFront does
const code = readFileSync(new URL("../infra/cloudfront/redirectWww.js", import.meta.url), "utf8");
const handler = runInNewContext(`"use strict";${code};handler`);

const makeEvent = (host, uri = "/", querystring = {}) => ({
  request: { method: "GET", uri, querystring, headers: { host: { value: host } } },
});
const locationFor = (...args) => handler(makeEvent(...args)).headers.location.value;

test("lets the main address through unchanged", () => {
  const event = makeEvent("noel-wilson.co.uk", "/blog/", { category: { value: "Stories" } });
  assert.equal(handler(event), event.request);
});

test("permanently redirects www to the same page", () => {
  assert.equal(handler(makeEvent("www.noel-wilson.co.uk")).statusCode, 301);
  assert.equal(locationFor("www.noel-wilson.co.uk"), "https://noel-wilson.co.uk/");
  assert.equal(locationFor("www.noel-wilson.co.uk", "/about-me/"), "https://noel-wilson.co.uk/about-me/");
});

test("keeps everything after the question mark", () => {
  const querystring = {
    category: { value: "Pet%20Simulator" },
    tag: { value: "a", multiValue: [{ value: "a" }, { value: "b" }] },
    preview: { value: "" },
  };
  assert.equal(
    locationFor("www.noel-wilson.co.uk", "/blog/", querystring),
    "https://noel-wilson.co.uk/blog/?category=Pet%20Simulator&tag=a&tag=b&preview"
  );
});
