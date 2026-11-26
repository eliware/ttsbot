function logPlaybackIdle({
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
}) {
  metrics.playbackIdleAt = now();
  log.debug("Discord TTS playback idle", {
    guildId,
    userId,
    audioBytes: getAudioBytes(),
    playbackTotalMs: Math.round(metrics.playbackIdleAt - metrics.requestStartedAt),
    openaiToPlaybackIdleMs:
      metrics.openaiFirstByteAt == null
        ? undefined
        : Math.round(metrics.playbackIdleAt - metrics.openaiFirstByteAt),
    streamState: {
      openai: {
        ended: Boolean(source.readableEnded),
        destroyed: Boolean(source.destroyed),
        bufferedBytes: source.readableLength,
        flowing: source.readableFlowing,
      },
      resampler: {
        ended: Boolean(resampler.readableEnded),
        destroyed: Boolean(resampler.destroyed),
        readableBytes: resampler.readableLength,
        writableBytes: resampler.writableLength,
        waitingForDrain: resampler.writableNeedDrain,
      },
      jitterBuffer: {
        ended: Boolean(jitterBuffer.readableEnded),
        destroyed: Boolean(jitterBuffer.destroyed),
        readableBytes: jitterBuffer.readableLength,
        writableBytes: jitterBuffer.writableLength,
        waitingForDrain: jitterBuffer.writableNeedDrain,
      },
      discordResource: { ended: resource.ended, readable: resource.readable },
    },
  });
}

export default logPlaybackIdle;
