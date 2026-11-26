import { expect, jest, test } from "@jest/globals";
const defaultLog = { warn: jest.fn(), error: jest.fn() };
jest.unstable_mockModule("@eliware/common", () => ({ log: defaultLog, path: jest.fn() }));
const { default: prepareValidatedPlaybackInput } =
  await import("../../../src/audio/input/preparation.mjs");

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
