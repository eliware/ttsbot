function logQueueWait({ guildId, job, remaining, log, now = () => performance.now() }) {
  log.debug("TTS queue processing", {
    guildId,
    remaining,
    userId: job.userId,
    queueWaitMs: job.receivedAt == null ? undefined : Math.round(now() - job.receivedAt),
  });
}

export default logQueueWait;
