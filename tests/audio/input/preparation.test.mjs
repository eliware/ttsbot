import { expect, jest, test } from "@jest/globals";
const defaultLog = { warn: jest.fn(), error: jest.fn() };
jest.unstable_mockModule("@eliware/common", () => ({ log: defaultLog, path: jest.fn() }));
const { default: prepareValidatedPlaybackInput } =
  await import("../../../src/audio/input/preparation.mjs");

test("waits for voice readiness and prepares settings and text", async () => {
  const waitForState = jest.fn(async () => {});
  const getUserSettings = jest.fn(async () => ({ voice: "nova" }));
  const replaceText = jest.fn(async (text) => `${text}!`);
  const input = await prepareValidatedPlaybackInput({
    text: "hello",
    guildId: "guild",
    userId: "user",
    state: { connection: "connection" },
    waitForState,
    connectionStatus: { Ready: "ready" },
    getUserSettings,
    replaceText,
    log: { warn: jest.fn(), error: jest.fn() },
  });
  expect(waitForState).toHaveBeenCalledWith("connection", "ready", 10_000);
  expect(input).toEqual({ inputText: "hello!", voice: "nova" });
});

test("uses default dependencies when voice readiness fails", async () => {
  await expect(
    prepareValidatedPlaybackInput({
      text: "hello",
      guildId: "guild",
      userId: "user",
      state: { connection: "connection" },
      waitForState: async () => {
        throw new Error("not ready");
      },
      connectionStatus: { Ready: "ready" },
      getUserSettings: undefined,
      replaceText: undefined,
      log: undefined,
    }),
  ).resolves.toBeNull();
});
