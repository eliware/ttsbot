import { expect, jest, test } from "@jest/globals";
import cleanupGuildAudio from "../../src/application/audio-cleanup.mjs";

test("cleans each cached or active guild once", async () => {
  const guildIds = [];
  const getVoiceConnection = jest.fn(() => null);
  const cleanupGuild = jest.fn(async (guildId) => guildIds.push(guildId));
  await cleanupGuildAudio({
    client: {
      guilds: {
        cache: new Map([
          ["cached", {}],
          ["active", {}],
        ]),
      },
    },
    stopAndClear: cleanupGuild,
    getVoiceConnection,
    ensureGuildState: () => ({ connection: null }),
    getGuildStateIds: () => ["cached", "stale"],
    log: { error: jest.fn() },
  });
  expect(guildIds).toEqual(["cached", "active", "stale"]);
  expect(getVoiceConnection).toHaveBeenCalledTimes(3);
});

test("cleans active guilds when the Discord client is absent", async () => {
  const cleaned = [];
  await cleanupGuildAudio({
    client: null,
    stopAndClear: async (guildId) => cleaned.push(guildId),
    getVoiceConnection: () => null,
    ensureGuildState: () => ({ connection: null }),
    getGuildStateIds: () => ["active"],
    log: { error: jest.fn() },
  });
  expect(cleaned).toEqual(["active"]);
});
