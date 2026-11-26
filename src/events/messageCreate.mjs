import __moduleDefault2 from "../tts/queue.mjs";
const enqueueSpeech = __moduleDefault2;
import createVoiceAssigner from "../tts/voice/assignment.mjs";
import getEligibleMessage from "../discord/message/eligibility.mjs";
import handleVoiceAssignmentFailure from "../discord/message/assignment-fallback.mjs";
import __moduleDefault6 from "../discord/message/queue.mjs";
const enqueueMessageForSpeech = __moduleDefault6;

export default async function ({ log }, message) {
  const eligible = getEligibleMessage({ message });
  if (!eligible) return;
  log.debug("messageCreate received", {
    guildId: message.guildId,
    channelId: message.channelId,
    messageId: message.id,
  });
  const { state, content } = eligible;
  const userId = message.author.id;
  await handleVoiceAssignmentFailure({
    assignVoice: createVoiceAssigner(),
    guildId: message.guildId,
    userId,
    state,
    log,
  });
  await enqueueMessageForSpeech({
    enqueueSpeech,
    guildId: message.guildId,
    channelId: message.channelId,
    content,
    userId,
    userTag: message.author.tag,
    log,
  });
}
