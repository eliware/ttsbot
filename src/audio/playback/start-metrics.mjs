function logPlaybackStarted({ metrics, receivedAt, guildId, userId, log, now }) {
  if (metrics.playbackFirstByteAt != null) return false;
  metrics.playbackFirstByteAt = now();
  log.debug("Discord audio playback started", {
    guildId,
    userId,
    playbackStartMs: Math.round(metrics.playbackFirstByteAt - metrics.requestStartedAt),
    discordToPlaybackMs:
      receivedAt == null ? undefined : Math.round(metrics.playbackFirstByteAt - receivedAt),
  });
  return true;
}

export default logPlaybackStarted;
