import { expect, jest, test } from "@jest/globals";
import __moduleDefault27 from "../../../src/audio/response/observation.mjs";
const observeSpeechResponse = __moduleDefault27;

test("records metrics when a response arrives", () => {
  const metrics = { requestStartedAt: 10 };
  const log = { debug: jest.fn() };
  observeSpeechResponse({
    metrics,
    now: () => 25,
    receivedAt: 20,
    guildId: "g",
    userId: "u",
    hasBody: true,
    log,
  });
  expect(metrics.responseReceivedAt).toBe(25);
  expect(log.debug).toHaveBeenCalled();
});
