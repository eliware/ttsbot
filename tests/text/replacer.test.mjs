import { describe, expect, test } from "@jest/globals";
import __moduleDefault75 from "../../src/text/replacer.mjs";
const createTextReplacer = __moduleDefault75;

describe("text replacer", () => {
  test("applies replacement rules to input", async () => {
    const replaceText = createTextReplacer({
      loadReplacements: async () => [{ regex: /\bbrb\b/gi, replace: "be right back" }],
    });
    await expect(replaceText("BRB soon")).resolves.toBe("be right back soon");
  });
});
