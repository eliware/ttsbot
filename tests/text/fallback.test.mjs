import { describe, expect, jest, test } from "@jest/globals";
import preserveTextOnReplacementFailure from "../../src/text/fallback.mjs";
import createTextReplacer from "../../src/text/replacer.mjs";

describe("replacement fallback", () => {
  test("returns successful replacements with the default logger", async () => {
    await expect(preserveTextOnReplacementFailure("text", async () => "replaced")).resolves.toBe(
      "replaced",
    );
  });

  test("preserves input and logs when loading replacement rules fails", async () => {
    const error = new Error("rule loading failed");
    const logger = { error: jest.fn() };
    await expect(
      createTextReplacer({
        loadReplacements: async () => {
          throw error;
        },
        logger,
      })("text"),
    ).resolves.toBe("text");
    expect(logger.error).toHaveBeenCalledWith("Replacements error", error);
  });
});
