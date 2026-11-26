import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault29 from "../../src/audio/response.mjs";
const validateSpeechResponse = __moduleDefault29;

const base = () => ({
  signal: new AbortController().signal,
  receivedAt: 50,
  metrics: { requestStartedAt: 10 },
  now: () => 30,
  guildId: "guild",
  userId: "user",
  log: { debug: jest.fn(), error: jest.fn() },
});

describe("speech response validation", () => {
  test("returns early for an aborted result with the default logger", () => {
    expect(validateSpeechResponse({ result: { aborted: true } })).toBeNull();
  });

  test("accepts an already streamable body", () => {
    const deps = base();
    const body = { pipe: jest.fn() };
    const result = validateSpeechResponse({ ...deps, result: { response: { body } } });
    expect(result.source).toBe(body);
    expect(deps.metrics.responseReceivedAt).toBe(30);
    expect(deps.log.debug).toHaveBeenCalledWith(
      "OpenAI TTS response received",
      expect.objectContaining({ hasBody: true }),
    );
  });

  test("stops for failed results and missing bodies", () => {
    const deps = base();
    expect(validateSpeechResponse({ ...deps, result: { failed: true } })).toBeNull();
    expect(validateSpeechResponse({ ...deps, result: { response: {} } })).toBeNull();
    expect(deps.log.error).toHaveBeenCalledTimes(1);
  });

  test("discards nonstreamable response bodies", () => {
    const deps = base();
    const cancel = jest.fn();
    expect(
      validateSpeechResponse({ ...deps, result: { response: { body: { cancel } } } }),
    ).toBeNull();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(deps.log.error).toHaveBeenCalledTimes(1);
  });

  test("rejects a response when its request was aborted", () => {
    const deps = base();
    const controller = new AbortController();
    controller.abort();
    expect(
      validateSpeechResponse({
        ...deps,
        signal: controller.signal,
        result: { response: { body: { pipe: jest.fn() } } },
      }),
    ).toBeNull();
  });
});
