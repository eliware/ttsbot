import { describe, expect, test } from "@jest/globals";
import __moduleDefault68 from "../../src/text/applicator.mjs";
const applyReplacements = __moduleDefault68.applyReplacements;

describe("replacement applicator", () => {
  test("applies compiled rules in order", () => {
    expect(
      applyReplacements("LOL lolly a+b aab", [
        { regex: /\blol\b/gi, replace: "laugh out loud" },
        { regex: /\ba\+b\b/gi, replace: "sum" },
      ]),
    ).toBe("laugh out loud lolly sum aab");
  });

  test("preserves text when no rules exist", () => {
    expect(applyReplacements("hello", [])).toBe("hello");
  });
});
