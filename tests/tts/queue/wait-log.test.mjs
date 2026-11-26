import { expect, jest, test } from "@jest/globals";
import logQueueWait from "../../../src/tts/queue/wait-log.mjs";

test("logs queue wait time and remaining jobs", () => {
  const log = { debug: jest.fn() };
  logQueueWait({
    guildId: "guild",
    job: { userId: "user", receivedAt: 10 },
    remaining: 2,
    log,
    now: () => 25,
  });
  expect(log.debug).toHaveBeenCalledWith("TTS queue processing", {
    guildId: "guild",
    remaining: 2,
    userId: "user",
    queueWaitMs: 15,
  });
});

test("omits queue wait time when a job has no receive timestamp", () => {
  const log = { debug: jest.fn() };
  const now = jest.fn();
  logQueueWait({ guildId: "guild", job: {}, remaining: 0, log, now });
  expect(now).not.toHaveBeenCalled();
  expect(log.debug).toHaveBeenCalledWith(
    "TTS queue processing",
    expect.objectContaining({ queueWaitMs: undefined }),
  );
});
