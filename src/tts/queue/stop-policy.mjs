function applyQueueStopPolicy(state, { advanceGeneration = false } = {}) {
  if (advanceGeneration) state.queueGeneration = (state.queueGeneration ?? 0) + 1;
  state.queue = [];
}

export default applyQueueStopPolicy;
