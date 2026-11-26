import __moduleDefault25 from "./retry.mjs";
const requestSpeech = __moduleDefault25;
import __moduleDefault26 from "./response.mjs";
const validateSpeechResponse = __moduleDefault26;
import __moduleDefault27 from "../ttsPolicies.mjs";
const isRetryableOpenAIError = __moduleDefault27;
const openAIRetryDelay = __moduleDefault27.openAIRetryDelay;
import observeSpeechResponse from "./response/observer.mjs";

async function executeSpeechRequest({
  state,
  client,
  inputText,
  voice,
  receivedAt,
  guildId,
  userId,
  log,
  now,
  isRetryable = isRetryableOpenAIError,
  retryDelay = openAIRetryDelay,
  sleep,
}) {
  const controller = new AbortController();
  const current = { controller };
  state.current = current;
  const metrics = { receivedAt, requestStartedAt: now() };
  log.debug("OpenAI TTS request", {
    guildId,
    userId,
    voice,
    inputLength: inputText.length,
    model: "tts-1",
    responseFormat: "pcm",
  });
  const result = await requestSpeech({
    client,
    input: inputText,
    voice,
    signal: controller.signal,
    guildId,
    userId,
    log,
    isRetryableOpenAIError: isRetryable,
    openAIRetryDelay: retryDelay,
    sleep,
  });
  observeSpeechResponse({ result, metrics, now, receivedAt, guildId, userId, log });
  const audio = validateSpeechResponse({
    result,
    signal: controller.signal,
    guildId,
    userId,
    log,
  });
  if (!audio) {
    if (state.current === current) state.current = null;
    return null;
  }
  return { audio, current, metrics };
}

export default executeSpeechRequest;
