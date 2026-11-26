import __moduleDefault1 from "../../tts/state.mjs";
const ensureGuildState = __moduleDefault1;
import __moduleDefault2 from "./content.mjs";
const normalizeMessageContent = __moduleDefault2;
import isAllowedMessageContent from "./content-policy.mjs";

function getEligibleMessage({ message, getGuildState = ensureGuildState }) {
  if (message.author.bot || !message.guildId) return null;
  if (message.content?.length > 2000) return null;
  const state = getGuildState(message.guildId);
  if (!state.linkedTextChannelId || message.channelId !== state.linkedTextChannelId) return null;
  const content = normalizeMessageContent(message.content);
  if (!isAllowedMessageContent(content)) return null;
  return { state, content };
}

export default getEligibleMessage;
