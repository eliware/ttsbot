import handleVoiceAssignmentFailure from "./assignment-fallback.mjs";

async function assignMessageVoice({ assignVoice, guildId, userId, state, log }) {
  await handleVoiceAssignmentFailure({ assignVoice, guildId, userId, state, log });
}

export default assignMessageVoice;
