import { describe, expect, test } from "@jest/globals";
import normalizeReplacementInput from "../../src/text/normalizer.mjs";

describe("replacement input normalization", () => {
  test("converts input to text", () => {
    expect(normalizeReplacementInput("hello")).toBe("hello");
    expect(normalizeReplacementInput(42)).toBe("42");
    expect(normalizeReplacementInput(null)).toBe("null");
  });
});
