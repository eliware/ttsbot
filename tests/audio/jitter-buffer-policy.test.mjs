import { describe, expect, test } from "@jest/globals";
import calculateJitterBufferTargetBytes from "../../src/audio/jitter-buffer-policy.mjs";

describe("jitter buffer policy", () => {
  test("calculates target PCM bytes for the configured delay", () => {
    expect(calculateJitterBufferTargetBytes(200)).toBe(38_400);
    expect(calculateJitterBufferTargetBytes(1)).toBe(192);
    expect(calculateJitterBufferTargetBytes(0)).toBe(0);
  });
});
