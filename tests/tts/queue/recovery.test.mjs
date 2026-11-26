import { expect, jest, test } from "@jest/globals";
import trackQueueRecovery from "../../../src/tts/queue/recovery.mjs";

test("clears the active promise and restarts when queued work remains", async () => {
  const state = { queue: [{ text: "late" }], stopping: false, processing: null };
  const processQueue = jest.fn(async () => {});
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log: { error: jest.fn() },
  });

  expect(state.processing).toBe(tracked);
  await tracked;
  expect(state.processing).toBeNull();
  expect(processQueue).toHaveBeenCalledWith("guild");
});

test("does not restart while stopping and logs a restart failure", async () => {
  const failure = new Error("restart failed");
  const state = { queue: [{ text: "late" }], stopping: true, processing: null };
  const processQueue = jest.fn().mockRejectedValue(failure);
  const log = { error: jest.fn() };
  const tracked = trackQueueRecovery({
    processing: Promise.resolve(),
    state,
    guildId: "guild",
    processQueue,
    log,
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
  });
  await restarted;
  await Promise.resolve();
  expect(log.error).toHaveBeenCalledWith("Queue processing error", failure);
});
