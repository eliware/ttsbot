import { expect, jest, test } from "@jest/globals";
import createSpeechRequestState from "../../../src/audio/request/state.mjs";

test("stores request state, timing metrics, and request details", () => {
  const state = {};
  const log = { debug: jest.fn() };
  const request = createSpeechRequestState({
    state,
    inputText: "hello",
    voice: "coral",
    receivedAt: 5,
    guildId: "guild",
    userId: "user",
    log,
    now: () => 10,
  });
  expect(state.current).toBe(request.current);
  expect(request.metrics).toEqual({ receivedAt: 5, requestStartedAt: 10 });
  expect(request.signal.aborted).toBe(false);
  expect(log.debug).toHaveBeenCalledWith(
    "OpenAI TTS request",
    expect.objectContaining({ inputLength: 5, voice: "coral" }),
  );
});

test("clears only the request that still owns state", () => {
  const state = {};
  const makeRequest = () =>
    createSpeechRequestState({
      state,
      inputText: "hello",
      voice: "coral",
      receivedAt: null,
      guildId: "guild",
      userId: "user",
      log: { debug: jest.fn() },
      now: () => 10,
    });
  const request = makeRequest();
  request.clear();
  expect(state.current).toBeNull();
  const oldRequest = makeRequest();
  const newerRequest = { controller: new AbortController() };
  state.current = newerRequest;
  oldRequest.clear();
  expect(state.current).toBe(newerRequest);
});
