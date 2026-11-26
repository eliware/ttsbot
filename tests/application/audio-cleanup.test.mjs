import { expect, jest, test } from "@jest/globals";
import __moduleDefault7 from "../../src/application/audio-cleanup.mjs";
const cleanupGuildAudio = __moduleDefault7;
const stopGuildAudio = __moduleDefault7.stopGuildAudio;

test("stops guild audio and destroys its voice connection", async () => {
  const connection = { destroy: jest.fn() };
  const state = { connection };
  const stopAndClear = jest.fn();
  await cleanupGuildAudio({
    client: { guilds: { cache: new Map([["g", {}]]) } },
    stopAndClear,
    getVoiceConnection: () => connection,
    ensureGuildState: () => state,
    getGuildStateIds: () => [],
    log: { error: jest.fn() },
  });
  expect(stopAndClear).toHaveBeenCalledWith("g");
  expect(connection.destroy).toHaveBeenCalled();
  expect(state.connection).toBeNull();
});

test("cleans voice state absent from the Discord guild cache", async () => {
  const connection = { destroy: jest.fn() };
  const state = { connection };
  const stopAndClear = jest.fn();
  await cleanupGuildAudio({
    client: { guilds: { cache: new Map() } },
    stopAndClear,
    getVoiceConnection: () => connection,
    ensureGuildState: () => state,
    getGuildStateIds: () => ["uncached"],
    log: { error: jest.fn() },
  });
  expect(stopAndClear).toHaveBeenCalledWith("uncached");
  expect(connection.destroy).toHaveBeenCalled();
  expect(state.connection).toBeNull();
});

test("logs a failed audio stop and continues cleanup", async () => {
  const error = new Error("stop failed");
  const log = { error: jest.fn() };
  await expect(
    stopGuildAudio({
      guildId: "g",
      stopAndClear: async () => {
        throw error;
      },
      log,
    }),
  ).resolves.toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to stop guild audio", error);
});
