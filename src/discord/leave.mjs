import { getVoiceConnection } from "@discordjs/voice";
import __moduleDefault55 from "./connection-state.mjs";
const clearGuildVoiceConnection = __moduleDefault55.clearGuildVoiceConnection;

const loadGuildState = async (guildId) => (await import("../tts/state.mjs")).default(guildId);
const stopGuildAudio = async (guildId) =>
  (await import("../tts/stop.mjs")).default.stopAndClear(guildId);

function createLeaveAction({
  log,
  getConnection = getVoiceConnection,
  getGuildState = loadGuildState,
  stopAndClear = stopGuildAudio,
}) {
  return async function leave(interaction) {
    log.debug("Leave command started", {
      guildId: interaction.guildId,
      userId: interaction.user?.id,
    });
    const state = await getGuildState(interaction.guildId);
    const connection = getConnection(interaction.guildId);
    if (!connection)
      return interaction.reply({ content: "I am not in a voice channel.", flags: 64 });
    try {
      await stopAndClear(interaction.guildId);
    } catch (error) {
      log.error?.("Failed to stop guild audio before leave", error);
    }
    connection.destroy();
    clearGuildVoiceConnection(state, { clearQueue: true });
    await interaction.reply("Left the voice channel and cleared state.");
    log.debug("Leave command completed", { guildId: interaction.guildId });
  };
}

export default createLeaveAction;
