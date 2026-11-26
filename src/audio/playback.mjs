import __moduleDefault20 from "./playback/factory.mjs";
const createPlaybackDependencies = __moduleDefault20;
import __moduleDefault21 from "./input.mjs";
const preparePlaybackInput = __moduleDefault21;
import __moduleDefault22 from "./request-lifecycle.mjs";
const executeSpeechRequest = __moduleDefault22;
import __moduleDefault23 from "./playback/events.mjs";
const waitForPlayback = __moduleDefault23;
import attachStreamMetrics from "./stream/metrics.mjs";
import cleanupPlaybackFailure from "./playback/failure-cleanup.mjs";

function createPlayback(options = {}) {
  const {
    buildPipeline,
    getOpenAIClient,
    AudioStatus,
    waitForState,
    connectionStatus,
    getUserSettings,
    replaceText,
    isRetryable,
    retryDelay,
    log: logger,
    now,
    delay,
  } = createPlaybackDependencies(options);

  return async function playText(guildId, text, userId, _userTag, receivedAt, state) {
    const input = await preparePlaybackInput({
      text,
      state,
      guildId,
      userId,
      waitForState,
      connectionStatus,
      getUserSettings,
      replaceText,
      log: logger,
    });
    if (!input) return;
    const { inputText, voice } = input;

    const request = await executeSpeechRequest({
      state,
      client: getOpenAIClient(),
      inputText,
      voice,
      receivedAt,
      guildId,
      userId,
      log: logger,
      now,
      isRetryable,
      retryDelay,
      sleep: delay,
    });
    if (!request) return;
    const {
      audio: { response, source },
      current,
      metrics,
    } = request;

    try {
      const { resampler, jitterBuffer, resource } = buildPipeline(source);
      const getAudioBytes = attachStreamMetrics({
        source,
        resampler,
        metrics,
        receivedAt,
        guildId,
        userId,
        log: logger,
        now,
      });
      const player = state.player;
      Object.assign(current, { player, resource, source, resampler, jitterBuffer });
      return await waitForPlayback({
        source,
        jitterBuffer,
        response,
        resampler,
        resource,
        player,
        state,
        current,
        metrics,
        getAudioBytes,
        receivedAt,
        guildId,
        userId,
        AudioStatus,
        log: logger,
        now,
      });
    } catch (error) {
      cleanupPlaybackFailure({ current, state, responseBody: response.body });
      throw error;
    }
  };
}

export default createPlayback;
