import cleanupPlayback from "./cleanup.mjs";

function cleanupPlaybackFailure({ current, state, responseBody }) {
  cleanupPlayback({ state, current, responseBody, abort: true });
}

export default cleanupPlaybackFailure;
