import { expect, jest, test } from "@jest/globals";
import cleanupGuildVoice from "../../src/application/voice-cleanup.mjs";

test("stops guild audio, destroys its voice connection, and clears stored state", async () => {
  const connection = { destroy: jest.fn() };
  const state = { connection };
  const stopAndClear = jest.fn();
  await cleanupGuildVoice({
    guildId: "g",
    stopAndClear,
    getVoiceConnection: () => connection,
    ensureGuildState: () => state,
    log: { error: jest.fn() },
  });
  expect(stopAndClear).toHaveBeenCalledWith("g");
  expect(connection.destroy).toHaveBeenCalled();
  expect(state.connection).toBeNull();
});

test("logs audio, connection, and state cleanup failures independently", async () => {
  const stopError = new Error("stop failed");
  const connectionError = new Error("destroy failed");
  const stateError = new Error("state failed");
  const log = { error: jest.fn() };
  await cleanupGuildVoice({
    guildId: "g",
    stopAndClear: async () => {
      throw stopError;
    },
    getVoiceConnection: () => ({
      destroy() {
        throw connectionError;
      },
    }),
    ensureGuildState() {
      throw stateError;
    },
    log,
  });
  expect(log.error).toHaveBeenNthCalledWith(1, "Failed to stop guild audio", stopError);
  expect(log.error).toHaveBeenNthCalledWith(
    2,
    "Failed to destroy voice connection",
    connectionError,
  );
  expect(log.error).toHaveBeenNthCalledWith(3, "Failed to clear guild voice state", stateError);
});
