import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault18 from "../../../src/audio/playback/cleanup.mjs";
const cleanupPlayback = __moduleDefault18;

describe("playback cleanup", () => {
  test("preserves a newer current playback item", () => {
    const current = { source: { destroy: jest.fn() } };
    const newer = {};
    const state = { current: newer };
    cleanupPlayback({ state, current });
    expect(state.current).toBe(newer);
  });
});
