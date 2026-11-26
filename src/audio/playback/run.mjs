import waitForPlayback from "./events.mjs";
import attachStreamMetrics from "../stream/metrics.mjs";
import cleanupPlaybackFailure from "./failure-cleanup.mjs";

async function runPlayback({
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
  log,
  now,
}) {
  try {
    const { resampler, jitterBuffer, resource } = buildPipeline(source);
    const getAudioBytes = attachStreamMetrics({
      source,
      resampler,
      metrics,
      receivedAt,
      guildId,
      userId,
      log,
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
      log,
      now,
    });
  } catch (error) {
    cleanupPlaybackFailure({ current, state, responseBody: response.body });
    throw error;
  }
}

export default runPlayback;
