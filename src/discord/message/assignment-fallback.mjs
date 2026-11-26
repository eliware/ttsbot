async function handleVoiceAssignmentFailure({ assignVoice, guildId, userId, state, log }) {
  try {
    await assignVoice(guildId, userId, state);
  } catch (error) {
    log.error("Failed to assign user voice", error);
  }
}

export default handleVoiceAssignmentFailure;
