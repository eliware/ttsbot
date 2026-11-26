import { expect, test } from "@jest/globals";
import applyQueueStopPolicy from "../../../src/tts/queue/stop-policy.mjs";

test("advances the queue generation and clears queued work", () => {
  const state = { queue: [{ text: "queued" }], queueGeneration: 4 };
  applyQueueStopPolicy(state, { advanceGeneration: true });
  expect(state.queueGeneration).toBe(5);
  expect(state.queue).toEqual([]);
});

test("clears stopped queue items without advancing its generation", () => {
  const state = { queue: [{ text: "queued" }], queueGeneration: 4 };
  applyQueueStopPolicy(state);
  expect(state.queueGeneration).toBe(4);
  expect(state.queue).toEqual([]);
});
