import cleanupCurrent from "../../audioLifecycle.mjs";

function cleanupPlaybackFailure({ current, state, responseBody }) {
  cleanupCurrent(current, { responseBody });
  if (state.current === current) state.current = null;
}

export default cleanupPlaybackFailure;
