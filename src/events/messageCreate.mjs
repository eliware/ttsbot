import __moduleDefault1 from "../tts/state.mjs";
const ensureGuildState = __moduleDefault1;
import __moduleDefault2 from "../tts/queue.mjs";
const enqueueSpeech = __moduleDefault2;
import createVoiceAssigner from "../tts/voice/assignment.mjs";
import __moduleDefault4 from "../discord/message/content.mjs";
const normalizeMessageContent = __moduleDefault4;
import isAllowedMessageContent from "../discord/message/content-policy.mjs";
import __moduleDefault5 from "../discord/message/voice.mjs";
const assignMessageVoice = __moduleDefault5;
import __moduleDefault6 from "../discord/message/queue.mjs";
const enqueueMessageForSpeech = __moduleDefault6;

export default async function ({ log }, message) {
  if (message.author.bot || !message.guildId) return;
  log.debug("messageCreate received", {
    guildId: message.guildId,
    channelId: message.channelId,
    messageId: message.id,
  });
  const state = ensureGuildState(message.guildId);
  if (!state.linkedTextChannelId || message.channelId !== state.linkedTextChannelId) return;
  const content = normalizeMessageContent(message.content);
  if (!isAllowedMessageContent(content)) return;
  const userId = message.author.id;
  await assignMessageVoice({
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
