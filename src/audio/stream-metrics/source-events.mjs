import recordStreamTiming from "./timing.mjs";

function attachSourceMetricEvents({
  source,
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
      firstByteMs: Math.round(timestamp - metrics.requestStartedAt),
      discordToFirstOpenAIMs: receivedAt == null ? undefined : Math.round(timestamp - receivedAt),
    });
  });
  source.on("end", () => {
    const timestamp = recordStreamTiming({ metrics, stream: "source", event: "end", now });
    log.debug("OpenAI TTS stream ended", {
      guildId,
      userId,
      audioBytes: getAudioBytes(),
      openaiStreamMs:
        metrics.openaiFirstByteAt == null
          ? undefined
          : Math.round(timestamp - metrics.openaiFirstByteAt),
      requestToLastOpenAIMs: Math.round(timestamp - metrics.requestStartedAt),
    });
  });
}

export default attachSourceMetricEvents;
