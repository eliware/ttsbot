import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault88 from "../../src/tts/stop.mjs";
const createStopAction = __moduleDefault88;

describe("stop action", () => {
  test("cancels current audio and clears the queue when player stop throws", async () => {
    const error = new Error("player stop failed");
    const current = { controller: { abort: jest.fn() } };
    const state = {
      queue: [{ text: "queued" }],
      current,
      player: {
        state: { status: "playing" },
        stop: () => {
          throw error;
        },
      },
    };
    const log = { debug: jest.fn(), error: jest.fn() };
    await createStopAction({ getGuildState: () => state, log })("guild");
    expect(current.controller.abort).toHaveBeenCalledTimes(1);
    expect(state.queue).toEqual([]);
    expect(state.stopping).toBe(false);
    expect(log.error).toHaveBeenCalledWith("Failed to stop current TTS player", error);
  });

  test("completes stop when queue processing rejects", async () => {
    const error = new Error("processor failed");
    const state = {
      queue: [{ text: "queued" }],
      current: null,
      player: { state: { status: "idle" }, stop: jest.fn() },
      processing: null,
    };
    state.processing = Promise.reject(error).finally(() => {
      state.processing = null;
    });
    const log = { debug: jest.fn(), error: jest.fn() };
    await expect(
      createStopAction({ getGuildState: () => state, log })("guild"),
    ).resolves.toBeUndefined();
    expect(state.queue).toEqual([]);
    expect(state.stopping).toBe(false);
    expect(log.error).toHaveBeenCalledWith("Queue processing failed during stop", error);
  });

  test("clears the queue, stops the player, and cancels current audio", async () => {
    const current = { controller: { abort: jest.fn() } };
    const state = {
      queue: [{ text: "queued" }],
      current,
      player: { state: { status: "playing" }, stop: jest.fn() },
    };
    const stop = createStopAction({ getGuildState: () => state, log: { debug: jest.fn() } });
    await stop("guild");
    expect(state.queue).toEqual([]);
    expect(state.player.stop).toHaveBeenCalledWith(true);
    expect(current.controller.abort).toHaveBeenCalled();
  });
});

test("finishes cleanup when error logging throws", async () => {
  const error = new Error("player stop failed");
  const state = {
    queue: [{ text: "queued" }],
    current: null,
    player: {
      state: { status: "playing" },
      stop: () => {
        throw error;
      },
    },
  };
  const log = {
    debug: jest.fn(),
    error: () => {
      throw new Error("logger failed");
    },
  };

  await expect(
    createStopAction({ getGuildState: () => state, log })("guild"),
  ).resolves.toBeUndefined();
  expect(state.queue).toEqual([]);
  expect(state.stopping).toBe(false);
});
