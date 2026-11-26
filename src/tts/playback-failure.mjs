function logPlaybackFailure(error, log) {
  log.error("Error playing TTS:", error);
}

export default logPlaybackFailure;
