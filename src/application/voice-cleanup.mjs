async function cleanupGuildVoice({
  guildId,
  stopAndClear,
  getVoiceConnection,
  ensureGuildState,
  log,
}) {
  try {
    await stopAndClear(guildId);
  } catch (error) {
    log.error("Failed to stop guild audio", error);
  }
  try {
    getVoiceConnection(guildId)?.destroy();
  } catch (error) {
    log.error("Failed to destroy voice connection", error);
  }
  try {
    ensureGuildState(guildId).connection = null;
  } catch (error) {
    log.error("Failed to clear guild voice state", error);
  }
}

export default cleanupGuildVoice;
