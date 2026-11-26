import __moduleDefault28 from "../../audioLifecycle.mjs";
const cancelResponseBody = __moduleDefault28.cancelResponseBody;

function cancelAbortedSpeechResponse({ response, signal, guildId, userId, log }) {
  if (!signal?.aborted) return false;
  log.debug("Discarding canceled OpenAI TTS response", { guildId, userId });
  cancelResponseBody(response?.body);
  return true;
}

export default cancelAbortedSpeechResponse;
