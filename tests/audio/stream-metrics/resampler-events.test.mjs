import { EventEmitter } from "node:events";
import { expect, jest, test } from "@jest/globals";
import attachResamplerMetricEvents from "../../../src/audio/stream-metrics/resampler-events.mjs";

test("logs resampler first-byte and end metrics", () => {
  const resampler = new EventEmitter();
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  attachResamplerMetricEvents({
    resampler,
    metrics,
    guildId: "guild",
    userId: "user",
    log,
    now: () => 20,
  });
  resampler.emit("data");
  resampler.emit("data");
  resampler.emit("end");
  expect(metrics.resamplerFirstByteAt).toBe(20);
  expect(metrics.resamplerLastByteAt).toBe(20);
  expect(log.debug).toHaveBeenCalledWith(
    "Discord audio last PCM byte ready",
    expect.objectContaining({ resampledAudioMs: 0 }),
  );
});
