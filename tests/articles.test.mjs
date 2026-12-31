import test from "node:test";
import assert from "node:assert/strict";
import {
  filterArticles,
  getCategoryAccent,
  getPublishedArticles,
  getRelatedArticles,
  groupByCategory,
  orderCategories,
  paginateArticles,
} from "../src/utils/articles.ts";

const makeArticle = (title, category, date, extra = {}) => ({
  path: `/pages/blog/${title.toLowerCase().replace(/ /g, "-")}.tsx`,
  preview: {
    author: { name: "Noel" },
    date,
    articleTitle: title,
    shortIntro: `About ${title}`,
    tags: "",
    thumbnail: "",
    category,
    ...extra,
  },
});

const ARTICLES = [
  makeArticle("Old Story", "Stories", "June 16 2024"),
  makeArticle("New Experiment", "Experiments", "June 23 2026", { tags: "kubernetes" }),
  makeArticle("Unfinished", "Stories", "TBC"),
  makeArticle("A Talk", "Talks", "April 2025"),
  makeArticle("Old Experiment", "Experiments", "June 07 2025"),
];
const titles = (articles) => articles.map((each) => each.preview.articleTitle);

test("lists dated articles newest first and leaves out undated drafts", () => {
  assert.deepEqual(titles(getPublishedArticles(ARTICLES)), [
    "New Experiment",
    "Old Experiment",
    "A Talk",
    "Old Story",
  ]);
});

test("does not change the list it is given", () => {
  const before = titles(ARTICLES);
  getPublishedArticles(ARTICLES);
  assert.deepEqual(titles(ARTICLES), before);
});

test("puts known categories first and appends new ones automatically", () => {
  assert.deepEqual(orderCategories(ARTICLES, ["Experiments", "Stories"]), [
    "Experiments",
    "Stories",
    "Talks",
  ]);
});

test("leaves out a known category that has no articles", () => {
  assert.deepEqual(orderCategories(ARTICLES, ["Recipes", "Stories"]), [
    "Stories",
    "Experiments",
    "Talks",
  ]);
});

test("groups articles by category in order", () => {
  const groups = groupByCategory(getPublishedArticles(ARTICLES), ["Experiments", "Stories"]);
  assert.deepEqual(
    groups.map((group) => [group.category, titles(group.articles)]),
    [
      ["Experiments", ["New Experiment", "Old Experiment"]],
      ["Stories", ["Old Story"]],
      ["Talks", ["A Talk"]],
    ]
  );
});

test("filters by category, author and search together", () => {
  assert.equal(filterArticles(ARTICLES, {}).length, ARTICLES.length);
  assert.deepEqual(titles(filterArticles(ARTICLES, { category: "Talks" })), ["A Talk"]);
  assert.equal(filterArticles(ARTICLES, { author: "Someone else" }).length, 0);
  assert.deepEqual(titles(filterArticles(ARTICLES, { category: "Experiments", search: "old" })), [
    "Old Experiment",
  ]);
});

test("search ignores case and spaces, and looks at the intro and tags", () => {
  assert.deepEqual(titles(filterArticles(ARTICLES, { search: "  KUBERNETES " })), ["New Experiment"]);
  assert.deepEqual(titles(filterArticles(ARTICLES, { search: "about a talk" })), ["A Talk"]);
});

test("pages through every article exactly once, with an extra lead on page one", () => {
  const many = Array.from({ length: 60 }, (_, i) => makeArticle(`Post ${i}`, "Stories", "May 1 2026"));
  const first = paginateArticles(many, { page: 0, perPage: 12, hasLead: true });
  const pages = Array.from({ length: first.pageCount }, (_, page) =>
    paginateArticles(many, { page, perPage: 12, hasLead: true })
  );
  const seen = pages.flatMap(({ lead, items }) => titles(lead ? [lead, ...items] : items));

  assert.equal(first.pageCount, 5);
  assert.equal(pages[1].lead, undefined);
  assert.deepEqual(seen, titles(many));
});

test("handles an empty list and a page that is out of range", () => {
  assert.deepEqual(paginateArticles([], { page: 0, perPage: 12, hasLead: true }), {
    lead: undefined,
    items: [],
    page: 0,
    pageCount: 1,
  });
  assert.equal(paginateArticles(ARTICLES, { page: 99, perPage: 2, hasLead: false }).page, 2);
});

test("relates articles in the same category, without the current one", () => {
  const related = getRelatedArticles(ARTICLES, ARTICLES[1], 3);
  assert.deepEqual(titles(related), ["Old Experiment"]);
});

test("gives each category a steady accent and wraps round when they run out", () => {
  const order = ["Experiments", "Stories", "Talks"];
  assert.equal(getCategoryAccent("Experiments", order, ["a", "b"]), "a");
  assert.equal(getCategoryAccent("Talks", order, ["a", "b"]), "a");
  assert.equal(getCategoryAccent("Unknown", order, ["a", "b"]), "a");
});
