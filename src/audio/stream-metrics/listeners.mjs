import recordStreamTiming from "./timing.mjs";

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
  source.on("data", () => {
    const timestamp = recordStreamTiming({ metrics, stream: "source", event: "data", now });
    if (timestamp == null) return;
    log.debug("OpenAI TTS first audio byte", {
      guildId,
      userId,
      firstByteMs: Math.round(metrics.openaiFirstByteAt - metrics.requestStartedAt),
      discordToFirstOpenAIMs:
        receivedAt == null ? undefined : Math.round(metrics.openaiFirstByteAt - receivedAt),
    });
  });
  source.on("end", () => {
    recordStreamTiming({ metrics, stream: "source", event: "end", now });
    log.debug("OpenAI TTS stream ended", {
      guildId,
      userId,
      audioBytes: getAudioBytes(),
      openaiStreamMs:
        metrics.openaiFirstByteAt == null
          ? undefined
          : Math.round(metrics.openaiLastByteAt - metrics.openaiFirstByteAt),
      requestToLastOpenAIMs: Math.round(metrics.openaiLastByteAt - metrics.requestStartedAt),
    });
  });
  resampler.on("data", () => {
    const timestamp = recordStreamTiming({ metrics, stream: "resampler", event: "data", now });
    if (timestamp == null) return;
    log.debug("Discord audio first PCM byte ready", {
      guildId,
      userId,
      resamplerMs: Math.round(metrics.resamplerFirstByteAt - metrics.requestStartedAt),
    });
  });
  resampler.on("end", () => {
    recordStreamTiming({ metrics, stream: "resampler", event: "end", now });
    log.debug("Discord audio last PCM byte ready", {
      guildId,
      userId,
      resampledAudioMs:
        metrics.resamplerFirstByteAt == null
          ? undefined
          : Math.round(metrics.resamplerLastByteAt - metrics.resamplerFirstByteAt),
    });
  });
}

export default attachStreamMetricListeners;
