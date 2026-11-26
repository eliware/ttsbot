import { expect, jest, test } from "@jest/globals";
import recordStreamTiming from "../../../src/audio/stream-metrics/timing.mjs";

test("records first and last timestamps for each stream", () => {
  const metrics = {};
  const now = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(20).mockReturnValueOnce(30);
  expect(recordStreamTiming({ metrics, stream: "source", event: "data", now })).toBe(10);
  expect(recordStreamTiming({ metrics, stream: "source", event: "data", now })).toBeNull();
  expect(recordStreamTiming({ metrics, stream: "resampler", event: "end", now })).toBe(20);
  expect(recordStreamTiming({ metrics, stream: "source", event: "end", now })).toBe(30);
  expect(metrics).toEqual({
    openaiFirstByteAt: 10,
    resamplerLastByteAt: 20,
    openaiLastByteAt: 30,
  });
  expect(now).toHaveBeenCalledTimes(3);
});
