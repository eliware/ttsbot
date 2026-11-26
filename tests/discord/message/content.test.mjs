import { describe, expect, test } from "@jest/globals";
import __moduleDefault56 from "../../../src/discord/message/content.mjs";
const normalizeMessageContent = __moduleDefault56;

describe("message content normalization", () => {
  test("trims valid message content", () => {
    expect(normalizeMessageContent("  hello  ")).toBe("hello");
  });

  test("rejects empty and oversized content", () => {
    expect(normalizeMessageContent("")).toBeNull();
    expect(normalizeMessageContent("   ")).toBeNull();
    expect(normalizeMessageContent("x".repeat(2001))).toBeNull();
    expect(normalizeMessageContent(undefined)).toBeNull();
  });
});
