import __moduleDefault25 from "./retry.mjs";
const requestSpeech = __moduleDefault25;
import __moduleDefault26 from "./response.mjs";
const validateSpeechResponse = __moduleDefault26;
import __moduleDefault27 from "../ttsPolicies.mjs";
const isRetryableOpenAIError = __moduleDefault27;
const openAIRetryDelay = __moduleDefault27.openAIRetryDelay;
import observeSpeechResponse from "./response/observer.mjs";
import createSpeechRequestState from "./request/state.mjs";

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
  const requestState = createSpeechRequestState({
    state,
    inputText,
    voice,
    receivedAt,
    guildId,
    userId,
    log,
    now,
  });
  const result = await requestSpeech({
    client,
    input: inputText,
    voice,
    signal: requestState.signal,
    guildId,
    userId,
    log,
    isRetryableOpenAIError: isRetryable,
    openAIRetryDelay: retryDelay,
    sleep,
  });
  try {
    observeSpeechResponse({
      result,
      metrics: requestState.metrics,
      now,
      receivedAt,
      guildId,
      userId,
      log,
    });
    const audio = validateSpeechResponse({
      result,
      signal: requestState.signal,
      guildId,
      userId,
      log,
    });
    if (!audio) {
      requestState.clear();
      return null;
    }
    return { audio, current: requestState.current, metrics: requestState.metrics };
  } catch (error) {
    requestState.clear();
    throw error;
  }
}

export default executeSpeechRequest;
