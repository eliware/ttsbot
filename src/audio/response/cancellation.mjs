import cleanupResponseBody from "./cleanup/cleanup.mjs";

function cancelAbortedSpeechResponse({ response, signal, guildId, userId, log }) {
  if (!signal?.aborted) return false;
  log.debug("Discarding canceled OpenAI TTS response", { guildId, userId });
  cleanupResponseBody(response?.body);
  return true;
}

export default cancelAbortedSpeechResponse;
