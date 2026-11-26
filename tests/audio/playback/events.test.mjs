import { EventEmitter } from "node:events";
import { expect, jest, test } from "@jest/globals";
import waitForPlayback from "../../../src/audio/playback/events.mjs";

test("removes playback listeners when player setup fails", async () => {
  const player = new EventEmitter();
  const setupError = new Error("player setup failed");
  player.play = jest.fn(() => {
    throw setupError;
  });
  const source = new EventEmitter();
  const resampler = new EventEmitter();
  const log = { debug: jest.fn(), warn: jest.fn(), error: jest.fn() };

  await expect(
    waitForPlayback({
      source,
      response: { body: null },
      resampler,
      jitterBuffer: new EventEmitter(),
      resource: {},
      player,
      state: { current: {}, connection: null },
      current: {},
      metrics: { requestStartedAt: 1 },
      getAudioBytes: () => 0,
      receivedAt: null,
      guildId: "g",
      userId: "u",
      AudioStatus: { Idle: "idle", Playing: "playing", Buffering: "buffering" },
      log,
      now: () => 2,
    }),
  ).rejects.toBe(setupError);

  expect(source.listenerCount("error")).toBe(0);
  expect(resampler.listenerCount("error")).toBe(0);
});

test("preserves stream attachment errors during setup", async () => {
  const error = new Error("stream listener setup failed");
  const source = {
    on: () => {
      throw error;
    },
  };
  await expect(
    waitForPlayback({
      source,
      response: { body: null },
      resampler: {},
      jitterBuffer: {},
      resource: {},
      player: { on: jest.fn(), removeListener: jest.fn(), play: jest.fn() },
      state: { current: {}, connection: null },
      current: {},
      metrics: { requestStartedAt: 1 },
      getAudioBytes: () => 0,
      receivedAt: null,
      guildId: "g",
      userId: "u",
      AudioStatus: { Idle: "idle", Playing: "playing", Buffering: "buffering" },
      log: { debug: jest.fn(), warn: jest.fn(), error: jest.fn() },
      now: () => 2,
    }),
  ).rejects.toBe(error);
});

test("cleans playback when no voice connection or audio data exists", async () => {
  const player = new EventEmitter();
  player.play = jest.fn();
  const current = { source: { destroy: jest.fn() } };
  const state = { current, connection: null };
  const log = { debug: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const done = waitForPlayback({
    source: new EventEmitter(),
    response: { body: null },
    resampler: new EventEmitter(),
    jitterBuffer: new EventEmitter(),
    resource: { ended: false, readable: true },
    player,
    state,
    current,
    metrics: { requestStartedAt: 1 },
    getAudioBytes: () => 0,
    receivedAt: null,
    guildId: "g",
    userId: "u",
    AudioStatus: { Idle: "idle", Playing: "playing", Buffering: "buffering" },
    log,
    now: () => 2,
  });
  player.emit("buffering");
  player.emit("idle");
  await done;
  expect(log.warn).not.toHaveBeenCalled();
  expect(state.current).toBeNull();
});

test.each([
  ["source", "OpenAI TTS stream error", false],
  ["resampler", "PCM resampler error", false],
  ["source", "OpenAI TTS stream error", true],
])("stops playback and cleans up after a %s error", async (streamName, logMessage, stopFails) => {
  const player = new EventEmitter();
  player.play = jest.fn();
  const stopError = new Error("player stop failed");
  player.stop = jest.fn(() => {
    if (stopFails) throw stopError;
    player.emit("idle");
  });
  const source = new EventEmitter();
  const resampler = new EventEmitter();
  const current = {
    source: { destroy: jest.fn() },
    resampler: { destroy: jest.fn() },
    jitterBuffer: { destroy: jest.fn() },
  };
  const state = { current, connection: null };
  const error = new Error(`${streamName} failed`);
  const log = { debug: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const done = waitForPlayback({
    source,
    response: { body: null },
    resampler,
    jitterBuffer: current.jitterBuffer,
    resource: { ended: false, readable: true },
    player,
    state,
    current,
    metrics: { requestStartedAt: 1 },
    getAudioBytes: () => 0,
    receivedAt: null,
    guildId: "g",
    userId: "u",
    AudioStatus: { Idle: "idle", Playing: "playing", Buffering: "buffering" },
    log,
    now: () => 2,
  });

  (streamName === "source" ? source : resampler).emit("error", error);
  await done;

  expect(player.stop).toHaveBeenCalledWith(true);
  expect(log.error).toHaveBeenCalledWith(logMessage, error);
  if (stopFails)
    expect(log.error).toHaveBeenCalledWith(
      "Discord audio player stop failed after a stream error",
      stopError,
    );
  expect(current.source.destroy).toHaveBeenCalled();
  expect(current.resampler.destroy).toHaveBeenCalled();
  expect(current.jitterBuffer.destroy).toHaveBeenCalled();
  expect(state.current).toBeNull();
  expect(source.listenerCount("error")).toBe(0);
  expect(resampler.listenerCount("error")).toBe(0);
});
