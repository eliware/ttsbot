import { describe, expect, test } from "@jest/globals";
import isAllowedMessageContent from "../../../src/discord/message/content-policy.mjs";

describe("message content policy", () => {
  test("accepts nonempty content within Discord's limit", () => {
    expect(isAllowedMessageContent("hello")).toBe(true);
    expect(isAllowedMessageContent("x".repeat(2000))).toBe(true);
  });

  test("rejects empty, missing, and oversized content", () => {
    expect(isAllowedMessageContent("")).toBe(false);
    expect(isAllowedMessageContent(undefined)).toBe(false);
    expect(isAllowedMessageContent("x".repeat(2001))).toBe(false);
  });
});
