function attachPlaybackListeners({ player, AudioStatus, onIdle, onPlaying, onBuffering }) {
  player.on(AudioStatus.Idle, onIdle);
  player.on(AudioStatus.Playing, onPlaying);
  player.on(AudioStatus.Buffering, onBuffering);
  return function removePlaybackListeners() {
    player.removeListener(AudioStatus.Idle, onIdle);
    player.removeListener(AudioStatus.Playing, onPlaying);
    player.removeListener(AudioStatus.Buffering, onBuffering);
  };
}

export default attachPlaybackListeners;
