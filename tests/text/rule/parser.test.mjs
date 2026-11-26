import { expect, test } from "@jest/globals";
import parseReplacementRules from "../../../src/text/rule/parser.mjs";

test("parses replacement entries and treats empty content as an empty list", () => {
  expect(parseReplacementRules('[{"search":"brb","replace":"back"}]')).toEqual([
    { search: "brb", replace: "back" },
  ]);
  expect(parseReplacementRules("")).toEqual([]);
});

test("rejects invalid replacement JSON", () => {
  expect(() => parseReplacementRules("invalid")).toThrow(SyntaxError);
});
