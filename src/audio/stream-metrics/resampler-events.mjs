import recordStreamTiming from "./timing.mjs";

function attachResamplerMetricEvents({ resampler, metrics, guildId, userId, log, now }) {
  resampler.on("data", () => {
    const timestamp = recordStreamTiming({ metrics, stream: "resampler", event: "data", now });
    if (timestamp == null) return;
    log.debug("Discord audio first PCM byte ready", {
      guildId,
      userId,
      resamplerMs: Math.round(timestamp - metrics.requestStartedAt),
    });
  });
  resampler.on("end", () => {
    const timestamp = recordStreamTiming({ metrics, stream: "resampler", event: "end", now });
    log.debug("Discord audio last PCM byte ready", {
      guildId,
      userId,
      resampledAudioMs:
        metrics.resamplerFirstByteAt == null
          ? undefined
          : Math.round(timestamp - metrics.resamplerFirstByteAt),
    });
  });
}

export default attachResamplerMetricEvents;
