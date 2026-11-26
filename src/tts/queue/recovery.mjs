function trackQueueRecovery({ processing, state, guildId, processQueue, log }) {
  const tracked = processing.finally(() => {
    state.processing = null;
    if (!state.stopping && state.queue.length > 0) {
      processQueue(guildId).catch((error) => log.error("Queue processing error", error));
    }
  });
  state.processing = tracked;
  return tracked;
}

export default trackQueueRecovery;
