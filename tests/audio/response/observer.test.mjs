import { expect, jest, test } from "@jest/globals";
import observeSpeechResponse from "../../../src/audio/response/observer.mjs";

test("records and logs response timing", () => {
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  observeSpeechResponse({
    result: { response: { body: {} } },
    metrics,
    now: () => 30,
    receivedAt: 20,
    guildId: "g",
    userId: "u",
    log,
  });
  expect(metrics.responseReceivedAt).toBe(30);
  expect(log.debug).toHaveBeenCalledWith("OpenAI TTS response received", {
    guildId: "g",
    userId: "u",
    hasBody: true,
    requestMs: 20,
    discordToOpenAIResponseMs: 10,
  });
});

test.each([{ aborted: true }, { failed: true }])("skips failed response results", (result) => {
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  observeSpeechResponse({
    result,
    metrics,
    now: () => 30,
    receivedAt: 20,
    guildId: "g",
    userId: "u",
    log,
  });
  expect(metrics.responseReceivedAt).toBeUndefined();
  expect(log.debug).not.toHaveBeenCalled();
});

test("ignores a missing request result", () => {
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  observeSpeechResponse({ result: null, metrics, now: jest.fn(), log });
  expect(metrics.responseReceivedAt).toBeUndefined();
  expect(log.debug).not.toHaveBeenCalled();
});
