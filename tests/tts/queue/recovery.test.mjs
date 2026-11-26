import { expect, jest, test } from "@jest/globals";
import trackQueueRecovery from "../../../src/tts/queue/recovery.mjs";

test("clears the active promise and restarts when queued work remains", async () => {
  const state = {
    queue: [{ text: "late" }],
    stopping: false,
    processing: null,
    queueGeneration: 3,
  };
  const processQueue = jest.fn(async () => {});
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log: { error: jest.fn() },
    generation: 3,
  });

  expect(state.processing).toBe(tracked);
  await tracked;
  expect(state.processing).toBeNull();
  expect(processQueue).toHaveBeenCalledWith("guild");
});

test("does not restart while stopping and logs a restart failure", async () => {
  const failure = new Error("restart failed");
  const state = { queue: [{ text: "late" }], stopping: true, processing: null, queueGeneration: 0 };
  const processQueue = jest.fn().mockRejectedValue(failure);
  const log = { error: jest.fn() };
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log,
    generation: 0,
  });
  await tracked;
  expect(processQueue).not.toHaveBeenCalled();

  state.stopping = false;
  const restarted = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log,
    generation: 0,
  });
  await restarted;
  await Promise.resolve();
  expect(log.error).toHaveBeenCalledWith("Queue processing error", failure);
});

test("does not restart work after the queue generation changes", async () => {
  const state = {
    queue: [{ text: "late" }],
    stopping: false,
    processing: null,
    queueGeneration: 1,
  };
  const processQueue = jest.fn(async () => {});
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log: { error: jest.fn() },
    generation: 0,
  });

  await tracked;
  expect(processQueue).not.toHaveBeenCalled();
});

test("does not restart when no queued work remains", async () => {
  const state = { queue: [], stopping: false, processing: null, queueGeneration: 0 };
  const processQueue = jest.fn(async () => {});
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log: { error: jest.fn() },
    generation: 0,
  });

  await tracked;
  expect(processQueue).not.toHaveBeenCalled();
});

test("uses the default generation when state has none", async () => {
  const state = { queue: [{ text: "late" }], stopping: false, processing: null };
  const processQueue = jest.fn(async () => {});
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log: { error: jest.fn() },
    generation: 0,
  });

  await tracked;
  expect(processQueue).toHaveBeenCalledWith("guild");
});
