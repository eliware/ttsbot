import { describe, expect, jest, test } from "@jest/globals";
import cleanupPlayback from "../../../src/audio/playback/cleanup.mjs";

describe("playback cleanup", () => {
  test("cleans resources without aborting during idle cleanup", () => {
    const current = {
      controller: { abort: jest.fn() },
      source: { destroy: jest.fn() },
    };
    const state = { current };

    cleanupPlayback({ state, current });

    expect(current.controller.abort).not.toHaveBeenCalled();
    expect(current.source.destroy).toHaveBeenCalledTimes(1);
    expect(state.current).toBeNull();
  });

  test("preserves a newer current playback item", () => {
    const current = { source: { destroy: jest.fn() } };
    const newer = {};
    const state = { current: newer };

    cleanupPlayback({ state, current });

    expect(state.current).toBe(newer);
  });
});
