import preparePlaybackInput from "../input.mjs";
import executeSpeechRequest from "../request-lifecycle.mjs";

async function createPlaybackRequest({
  state,
  text,
  guildId,
  userId,
  receivedAt,
  getOpenAIClient,
  log,
  now,
  waitForState,
  connectionStatus,
  getUserSettings,
  replaceText,
  isRetryable,
  retryDelay,
  sleep,
}) {
  const playbackGeneration = state.playbackGeneration ?? 0;
  const input = await preparePlaybackInput({
    text,
    state,
    guildId,
    userId,
    waitForState,
    connectionStatus,
    getUserSettings,
    replaceText,
    log,
  });
  if (!input || (state.playbackGeneration ?? 0) !== playbackGeneration) return null;
  return executeSpeechRequest({
    state,
    client: getOpenAIClient(),
    inputText: input.inputText,
    voice: input.voice,
    receivedAt,
    guildId,
    userId,
    log,
    now,
    isRetryable,
    retryDelay,
    sleep,
  });
}

export default createPlaybackRequest;
