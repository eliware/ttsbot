function shouldStartQueueProcessing(state) {
  return !state.playing && !state.stopping;
}

export default shouldStartQueueProcessing;
