import { expect, test } from "@jest/globals";
import shouldStartQueueProcessing from "../../../src/tts/queue/start-policy.mjs";

test("starts processing only when the guild has no active processor", () => {
  expect(shouldStartQueueProcessing({ playing: false, stopping: false })).toBe(true);
  expect(shouldStartQueueProcessing({ playing: true, stopping: false })).toBe(false);
  expect(shouldStartQueueProcessing({ playing: false, stopping: true })).toBe(false);
  expect(
    shouldStartQueueProcessing({ playing: false, stopping: false, processing: Promise.resolve() }),
  ).toBe(false);
});
