import { expect, jest, test } from "@jest/globals";
import __moduleDefault7 from "../../src/application/audio-cleanup.mjs";
const cleanupGuildAudio = __moduleDefault7;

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
