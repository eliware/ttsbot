import { describe, expect, test } from "@jest/globals";
import __moduleDefault70 from "../../src/text/compiler.mjs";
const compileReplacements = __moduleDefault70;

describe("replacement compiler", () => {
  test("compiles replacement entries", () => {
    const replacements = compileReplacements([
      { search: "lol", replace: "laugh out loud" },
      { search: "a+b", replace: "sum" },
    ]);
    expect(replacements).toHaveLength(2);
    expect(replacements.map(({ replace }) => replace)).toEqual(["laugh out loud", "sum"]);
    expect(replacements.every(({ regex }) => regex instanceof RegExp)).toBe(true);
  });

  test("compiles an empty entry list", () => {
    expect(compileReplacements([])).toEqual([]);
  });
});
