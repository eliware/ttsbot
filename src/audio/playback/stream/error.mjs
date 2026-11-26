function createPlaybackStreamErrorHandler({ player, onIdle, log }) {
  return function handlePlaybackStreamError() {
    try {
      player.stop(true);
    } catch (error) {
      log.error("Discord audio player stop failed after a stream error", error);
    } finally {
      onIdle();
    }
  };
}

export default createPlaybackStreamErrorHandler;
