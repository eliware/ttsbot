import cleanupGuildVoice from "./voice-cleanup.mjs";
import __moduleDefault1 from "../tts/state.mjs";
const getActiveGuildStateIds = __moduleDefault1.getGuildStateIds;

async function cleanupGuildAudio({
  client,
  stopAndClear,
  getVoiceConnection,
  ensureGuildState,
  getGuildStateIds = getActiveGuildStateIds,
  log,
}) {
  const guildIds = new Set([...(client?.guilds?.cache?.keys?.() ?? []), ...getGuildStateIds()]);
  for (const guildId of guildIds) {
    await cleanupGuildVoice({ guildId, stopAndClear, getVoiceConnection, ensureGuildState, log });
  }
}
export default cleanupGuildAudio;
