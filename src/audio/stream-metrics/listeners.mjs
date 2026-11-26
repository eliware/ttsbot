import attachSourceMetricEvents from "./source-events.mjs";
import attachResamplerMetricEvents from "./resampler-events.mjs";

function attachStreamMetricListeners({
  source,
  resampler,
  metrics,
  receivedAt,
  guildId,
  userId,
  log,
  now,
  getAudioBytes,
}) {
  attachSourceMetricEvents({
    source,
    metrics,
    receivedAt,
    guildId,
    userId,
    log,
    now,
    getAudioBytes,
  });
  attachResamplerMetricEvents({ resampler, metrics, guildId, userId, log, now });
}

export default attachStreamMetricListeners;
