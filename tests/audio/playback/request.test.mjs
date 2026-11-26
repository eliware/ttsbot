import { expect, jest, test } from "@jest/globals";
import createPlaybackRequest from "../../../src/audio/playback/request.mjs";

test("prepares input before creating a speech request", async () => {
  const getOpenAIClient = jest.fn(() => ({
    audio: { speech: { create: async () => ({ body: { pipe: jest.fn() } }) } },
  }));
  const request = await createPlaybackRequest({
    state: { connection: {} },
    text: "hello",
    guildId: "guild",
    userId: "user",
    receivedAt: 5,
    getOpenAIClient,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    now: () => 10,
    waitForState: async () => {},
    connectionStatus: { Ready: "ready" },
    getUserSettings: async () => ({ voice: "coral" }),
    replaceText: async (text) => text,
    sleep: async () => {},
  });
  expect(request.audio.source).toBeDefined();
  expect(request.metrics.requestStartedAt).toBe(10);
  expect(getOpenAIClient).toHaveBeenCalledTimes(1);
});

test("does not create a client when playback input is invalid", async () => {
  const getOpenAIClient = jest.fn();
  await expect(
    createPlaybackRequest({
      state: {},
      text: "",
      guildId: "guild",
      userId: "user",
      getOpenAIClient,
      log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
      now: () => 10,
      waitForState: async () => {},
      connectionStatus: { Ready: "ready" },
    }),
  ).resolves.toBeNull();
  expect(getOpenAIClient).not.toHaveBeenCalled();
});

test("does not request speech when skip cancels during input preparation", async () => {
  const cancelCurrent = (await import("../../../src/tts/cancellation.mjs")).default;
  let ready;
  const readiness = new Promise((resolve) => {
    ready = resolve;
  });
  const getOpenAIClient = jest.fn();
  const state = { connection: {}, playbackGeneration: 0 };
  const requestPromise = createPlaybackRequest({
    state,
    text: "hello",
    guildId: "guild",
    userId: "user",
    receivedAt: 5,
    getOpenAIClient,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    now: () => 10,
    waitForState: () => readiness,
    connectionStatus: { Ready: "ready" },
    getUserSettings: async () => ({ voice: "coral" }),
    replaceText: async (text) => text,
    sleep: async () => {},
  });

  cancelCurrent(state);
  ready();
  await expect(requestPromise).resolves.toBeNull();
  expect(getOpenAIClient).not.toHaveBeenCalled();
});
