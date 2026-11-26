import __moduleDefault20 from "./playback/factory.mjs";
const createPlaybackDependencies = __moduleDefault20;
import runPlayback from "./playback/run.mjs";
import createPlaybackRequest from "./playback/request.mjs";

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
    const request = await createPlaybackRequest({
      state,
      text,
      guildId,
      userId,
      receivedAt,
      getOpenAIClient,
      log: logger,
      now,
      waitForState,
      connectionStatus,
      getUserSettings,
      replaceText,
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

    return runPlayback({
      buildPipeline,
      source,
      response,
      current,
      state,
      metrics,
      receivedAt,
      guildId,
      userId,
      AudioStatus,
      log: logger,
      now,
    });
  };
}

export default createPlayback;
