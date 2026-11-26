function shouldStartQueueProcessing(state) {
  return !state.playing && !state.stopping && !state.processing;
}

export default shouldStartQueueProcessing;
