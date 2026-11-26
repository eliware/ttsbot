import { expect, jest, test } from "@jest/globals";
import createPlaybackStreamErrorHandler from "../../../../src/audio/playback/stream/error.mjs";

test("stops the player and completes playback after a stream error", () => {
  const player = { stop: jest.fn() };
  const onIdle = jest.fn();
  const handler = createPlaybackStreamErrorHandler({ player, onIdle, log: { error: jest.fn() } });
  handler();
  expect(player.stop).toHaveBeenCalledWith(true);
  expect(onIdle).toHaveBeenCalledTimes(1);
});

test("logs stop failures and still completes playback", () => {
  const error = new Error("stop failed");
  const player = {
    stop: () => {
      throw error;
    },
  };
  const onIdle = jest.fn();
  const log = { error: jest.fn() };
  createPlaybackStreamErrorHandler({ player, onIdle, log })();
  expect(log.error).toHaveBeenCalledWith(
    "Discord audio player stop failed after a stream error",
    error,
  );
  expect(onIdle).toHaveBeenCalledTimes(1);
});
