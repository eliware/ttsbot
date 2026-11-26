import { expect, test } from "@jest/globals";
import __moduleDefault28 from "../../../src/audio/response/timing.mjs";
const recordSpeechResponseTiming = __moduleDefault28;

test("stores the response arrival time", () => {
  const metrics = {};
  expect(recordSpeechResponseTiming(metrics, () => 42)).toBe(42);
  expect(metrics.responseReceivedAt).toBe(42);
});
