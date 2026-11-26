import { expect, test } from "@jest/globals";
import createReplacementPattern from "../../src/text/pattern.mjs";

test("escapes search text and matches whole words without case sensitivity", () => {
  const pattern = createReplacementPattern("a+b");
  expect(pattern.test("A+B")).toBe(true);
  expect(pattern.test("aab")).toBe(false);
  expect(createReplacementPattern("lol").test("lolly")).toBe(false);
});

test("does not match a Latin search term inside a word with Unicode letters", () => {
  const pattern = createReplacementPattern("kys");
  expect(pattern.test("kys")).toBe(true);
  expect(pattern.test("Жkys")).toBe(false);
  expect(pattern.test("kys界")).toBe(false);
});
