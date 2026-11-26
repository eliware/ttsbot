import { EventEmitter } from "node:events";
import { expect, jest, test } from "@jest/globals";
import attachSourceMetricEvents from "../../../src/audio/stream-metrics/source-events.mjs";

test("logs source first-byte and end metrics", () => {
  const source = new EventEmitter();
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  attachSourceMetricEvents({
    source,
    metrics,
    receivedAt: 5,
    guildId: "guild",
    userId: "user",
    log,
    now: () => 20,
    getAudioBytes: () => 4,
  });
  source.emit("data");
  source.emit("data");
  source.emit("end");
  expect(metrics.openaiFirstByteAt).toBe(20);
  expect(metrics.openaiLastByteAt).toBe(20);
  expect(log.debug).toHaveBeenCalledWith(
    "OpenAI TTS stream ended",
    expect.objectContaining({ audioBytes: 4, openaiStreamMs: 0 }),
  );
});
