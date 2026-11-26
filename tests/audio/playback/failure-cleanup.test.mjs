import { expect, jest, test } from "@jest/globals";
import cleanupPlaybackFailure from "../../../src/audio/playback/failure-cleanup.mjs";

test("cleans playback resources and clears the matching current request", () => {
  const current = {
    controller: { abort: jest.fn() },
    source: { destroy: jest.fn() },
    resampler: { destroy: jest.fn() },
    jitterBuffer: { destroy: jest.fn() },
  };
  const responseBody = { destroy: jest.fn() };
  const state = { current };

  cleanupPlaybackFailure({ current, state, responseBody });

  expect(current.controller.abort).toHaveBeenCalledTimes(1);
  expect(current.source.destroy).toHaveBeenCalledTimes(1);
  expect(current.resampler.destroy).toHaveBeenCalledTimes(1);
  expect(current.jitterBuffer.destroy).toHaveBeenCalledTimes(1);
  expect(responseBody.destroy).toHaveBeenCalledTimes(1);
  expect(state.current).toBeNull();
});

test("keeps a newer current request when old playback fails", () => {
  const current = { source: { destroy: jest.fn() } };
  const newer = {};
  const state = { current: newer };

  cleanupPlaybackFailure({ current, state, responseBody: null });

  expect(current.source.destroy).toHaveBeenCalledTimes(1);
  expect(state.current).toBe(newer);
});
