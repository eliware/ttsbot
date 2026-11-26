import { describe, expect, test } from "@jest/globals";
import __moduleDefault91 from "../src/ttsPolicies.mjs";
const isRetryableOpenAIError = __moduleDefault91;
const openAIRetryDelay = __moduleDefault91.openAIRetryDelay;
const shouldLogBufferUnderrun = __moduleDefault91.shouldLogBufferUnderrun;

describe("OpenAI retry policy", () => {
  test("retries rate limits and server failures only", () => {
    expect(isRetryableOpenAIError({ status: 429 })).toBe(true);
    expect(isRetryableOpenAIError({ status: 500 })).toBe(true);
    expect(isRetryableOpenAIError({ status: 503 })).toBe(true);
    expect(isRetryableOpenAIError({ status: 599 })).toBe(true);
    expect(isRetryableOpenAIError({ status: 400 })).toBe(false);
    expect(isRetryableOpenAIError({ status: 401 })).toBe(false);
    expect(isRetryableOpenAIError({ status: 399 })).toBe(false);
    expect(isRetryableOpenAIError({ status: 499 })).toBe(false);
    expect(isRetryableOpenAIError(new Error("network failure"))).toBe(false);
    expect(isRetryableOpenAIError()).toBe(false);
    expect(isRetryableOpenAIError(null)).toBe(false);
    expect(isRetryableOpenAIError({})).toBe(false);
  });

  test("uses exponential backoff", () => {
    expect(openAIRetryDelay(0)).toBe(125);
    expect(openAIRetryDelay(1)).toBe(250);
    expect(openAIRetryDelay(2)).toBe(500);
    expect(openAIRetryDelay(3)).toBe(1000);
  });

  test("logs underruns only after playback starts", () => {
    expect(shouldLogBufferUnderrun(false)).toBe(false);
    expect(shouldLogBufferUnderrun(undefined)).toBe(false);
    expect(shouldLogBufferUnderrun(true)).toBe(true);
  });
});
