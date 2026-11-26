import __moduleDefault36 from "../ttsPolicies.mjs";
const isRetryableOpenAIError = __moduleDefault36;
const openAIRetryDelay = __moduleDefault36.openAIRetryDelay;
import __moduleDefault37 from "./openai-request.mjs";
const requestSpeechOnce = __moduleDefault37;

async function requestSpeech({
  client,
  input,
  voice,
  signal,
  guildId,
  userId,
  log,
  isRetryableOpenAIError: isRetryable = isRetryableOpenAIError,
  openAIRetryDelay: retryDelay = openAIRetryDelay,
  sleep,
}) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await requestSpeechOnce({ client, input, voice, signal });
      return { response };
    } catch (error) {
      if (signal.aborted) {
        log.debug("OpenAI TTS request aborted", { guildId, userId });
        return { aborted: true };
      }
      if (!isRetryable(error) || attempt === 3) {
        log.error("OpenAI TTS request error", error);
        return { failed: true };
      }
      const delayMs = retryDelay(attempt);
      log.warn("Retrying OpenAI TTS request", {
        guildId,
        userId,
        attempt,
        delayMs,
        status: error.status,
      });
      try {
        await sleep(delayMs);
        if (signal.aborted) {
          log.debug("OpenAI TTS request aborted", { guildId, userId });
          return { aborted: true };
        }
      } catch (delayError) {
        log.error("OpenAI TTS retry delay failed", delayError);
        return { failed: true };
      }
    }
  }
}

export default requestSpeech;
