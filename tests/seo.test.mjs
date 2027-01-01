import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isHiddenFromSearch, toPagePath } from "../src/utils/seo.ts";
import { isPageHidden } from "../scripts/sitemapPages.js";

const PUBLISHED_PATHS = ["/pages/blog/finished.tsx", "/pages/experiments/robot.tsx"];

test("page addresses always end in a slash", () => {
  assert.equal(toPagePath("/"), "/");
  assert.equal(toPagePath("/blog/finished"), "/blog/finished/");
  assert.equal(toPagePath("/blog/finished/"), "/blog/finished/");
});

test("page addresses leave out filters and anchors", () => {
  assert.equal(toPagePath("/blog/?category=Stories"), "/blog/");
  assert.equal(toPagePath("/blog/finished#comments"), "/blog/finished/");
});

test("published articles and ordinary pages can be found in search", () => {
  ["/", "/blog", "/about-me", "/blog/finished", "/experiments/robot"].forEach((pathname) =>
    assert.equal(isHiddenFromSearch(pathname, PUBLISHED_PATHS), false, pathname)
  );
});

test("drafts, tutorials and the not found page are hidden from search", () => {
  ["/blog/unfinished", "/blog/finish", "/experiments/idea", "/tutorial/icons", "/404"].forEach((pathname) =>
    assert.equal(isHiddenFromSearch(pathname, PUBLISHED_PATHS), true, pathname)
  );
});

test("the sitemap leaves out exported pages marked noindex", () => {
  const outDir = mkdtempSync(join(tmpdir(), "sitemap-"));
  const writePage = (name, robots) => {
    mkdirSync(join(outDir, name), { recursive: true });
    writeFileSync(join(outDir, name, "index.html"), `<meta name="robots" content="${robots}"/>`);
  };
  writePage("", "index,follow");
  writePage("draft", "noindex,follow");
  writePage("done", "index,follow");

  assert.equal(isPageHidden(outDir, "/draft"), true);
  assert.equal(isPageHidden(outDir, "/draft/"), true);
  assert.equal(isPageHidden(outDir, "/done"), false);
  assert.equal(isPageHidden(outDir, "/"), false);
  assert.throws(() => isPageHidden(outDir, "/missing"), /ENOENT/);
});
