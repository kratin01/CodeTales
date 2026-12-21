import test from "node:test";
import assert from "node:assert/strict";
import { readSaved, readingMinutes, selectStories } from "../src/stories.js";

const posts = [
  { _id: "a", title: "Payments", category: "Finance", description: "word ".repeat(221) },
  { _id: "b", title: "Savings", subTitle: "A college budget", category: "Finance" },
  { _id: "c", title: "College life", category: "Lifestyle" },
];

test("reading time ignores formatting and rounds up to a full minute", () => {
  assert.equal(readingMinutes("<p><br></p>"), 1);
  assert.equal(readingMinutes("<p>" + "one&nbsp;".repeat(220) + "</p>"), 1);
  assert.equal(readingMinutes("<p>" + "one ".repeat(220) + "</p><p>two</p>"), 2);
});

test("search combines topic, subtitle and saved posts", () => {
  const filter = { query: "  CoLLegE ", category: "Finance", savedIds: ["b", "c"] };
  assert.deepEqual(selectStories(posts, filter), [posts[1]]);
  assert.deepEqual(selectStories(posts, { ...filter, savedIds: [] }), []);
});

test("unpublished or deleted bookmarks never add posts to the feed", () => {
  assert.deepEqual(selectStories(posts, { savedIds: ["missing"] }), []);
});

test("sorting keeps the original feed order intact", () => {
  const ids = order => selectStories(posts, { order }).map(post => post._id);
  assert.deepEqual(ids("quick"), ["b", "c", "a"]);
  assert.deepEqual(ids("oldest"), ["c", "b", "a"]);
  assert.deepEqual(ids(""), ["a", "b", "c"]);
});

test("missing or malformed browser data produces an empty list", () => {
  for (const value of [null, "invalid", "{}", "42"]) assert.deepEqual(readSaved(value), []);
  assert.deepEqual(readSaved('["a", 2, null, "b"]'), ["a", "b"]);
});
