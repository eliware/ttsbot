import __moduleDefault38 from "../stream-metrics/listeners.mjs";
const attachStreamMetricListeners = __moduleDefault38;
import __moduleDefault39 from "../stream-metrics/byte-counter.mjs";
const attachAudioByteCounter = __moduleDefault39;

function attachStreamMetrics({
  source,
  resampler,
  metrics,
  receivedAt,
  guildId,
  userId,
  log,
  now,
}) {
  const getAudioBytes = attachAudioByteCounter(source);
  attachStreamMetricListeners({
    source,
    resampler,
    metrics,
    receivedAt,
    guildId,
    userId,
    log,
    now,
    getAudioBytes,
  });
  return getAudioBytes;
}

export default attachStreamMetrics;
