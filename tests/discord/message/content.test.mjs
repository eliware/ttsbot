import { describe, expect, test } from "@jest/globals";
import __moduleDefault56 from "../../../src/discord/message/content.mjs";
const normalizeMessageContent = __moduleDefault56;

describe("message content normalization", () => {
  test("trims valid message content", () => {
    expect(normalizeMessageContent("  hello  ")).toBe("hello");
  });

  test("trims empty and missing content without applying input policy", () => {
    expect(normalizeMessageContent("")).toBe("");
    expect(normalizeMessageContent("   ")).toBe("");
    expect(normalizeMessageContent("x".repeat(2001))).toHaveLength(2001);
    expect(normalizeMessageContent(undefined)).toBeUndefined();
  });
});
