import { EventEmitter } from "node:events";
import { expect, jest, test } from "@jest/globals";
import attachPlaybackListeners from "../../../src/audio/playback/listeners.mjs";

test("attaches and removes each playback listener", () => {
  const player = new EventEmitter();
  const listeners = {
    onIdle: jest.fn(),
    onPlaying: jest.fn(),
    onBuffering: jest.fn(),
  };
  const AudioStatus = { Idle: "idle", Playing: "playing", Buffering: "buffering" };
  const removeListeners = attachPlaybackListeners({ player, AudioStatus, ...listeners });

  expect(player.listenerCount("idle")).toBe(1);
  expect(player.listenerCount("playing")).toBe(1);
  expect(player.listenerCount("buffering")).toBe(1);
  removeListeners();
  expect(player.listenerCount("idle")).toBe(0);
  expect(player.listenerCount("playing")).toBe(0);
  expect(player.listenerCount("buffering")).toBe(0);
});
