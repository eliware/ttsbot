import __moduleDefault10 from "../../ttsPolicies.mjs";
const shouldLogBufferUnderrun = __moduleDefault10.shouldLogBufferUnderrun;
import __moduleDefault11 from "../stream/errors.mjs";
const attachAudioStreamErrorHandlers = __moduleDefault11;
import __moduleDefault12 from "../stream/metrics.mjs";
const attachStreamMetrics = __moduleDefault12;
import __moduleDefault13 from "./metrics.mjs";
const logPlaybackIdle = __moduleDefault13.logPlaybackIdle;
const logPlaybackStarted = __moduleDefault13;
import __moduleDefault14 from "./cleanup.mjs";
const cleanupPlayback = __moduleDefault14;

function waitForPlayback({
  source,
  jitterBuffer,
  response,
  resampler,
  resource,
  player,
  state,
  current,
  metrics,
  receivedAt,
  guildId,
  userId,
  AudioStatus,
  log,
  now,
}) {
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

  return new Promise((resolve, reject) => {
    let settled = false;
    let removeStreamErrorHandlers;
    const onIdle = () => {
      if (settled) return;
      settled = true;
      removeStreamErrorHandlers();
      player.removeListener(AudioStatus.Idle, onIdle);
      player.removeListener(AudioStatus.Playing, onPlaying);
      player.removeListener(AudioStatus.Buffering, onBuffering);
      logPlaybackIdle({
        metrics,
        getAudioBytes,
        source,
        resampler,
        jitterBuffer,
        resource,
        guildId,
        userId,
        log,
        now,
      });
      cleanupPlayback({ state, current, responseBody: response.body });
      resolve();
    };
    const onStreamError = () => {
      try {
        player.stop(true);
      } catch (error) {
        log.error("Discord audio player stop failed after a stream error", error);
      } finally {
        onIdle();
      }
    };
    const onBuffering = () => {
      if (shouldLogBufferUnderrun(metrics.playbackFirstByteAt != null))
        log.warn("Discord audio buffer underrun", { guildId, userId });
    };
    const onPlaying = () => {
      logPlaybackStarted({ metrics, receivedAt, guildId, userId, log, now });
    };
    try {
      removeStreamErrorHandlers = attachAudioStreamErrorHandlers({
        source,
        resampler,
        log,
        onError: onStreamError,
      });
      player.on(AudioStatus.Idle, onIdle);
      player.on(AudioStatus.Playing, onPlaying);
      player.on(AudioStatus.Buffering, onBuffering);
      if (state.connection) state.connection.subscribe(player);
      player.play(resource);
    } catch (error) {
      removeStreamErrorHandlers();
      player.removeListener(AudioStatus.Idle, onIdle);
      player.removeListener(AudioStatus.Playing, onPlaying);
      player.removeListener(AudioStatus.Buffering, onBuffering);
      reject(error);
    }
  });
}

export default waitForPlayback;
