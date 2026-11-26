import __moduleDefault9 from "../../audioLifecycle.mjs";
const cleanupCurrent = __moduleDefault9;

function cleanupPlayback({ state, current, responseBody, abort = false }) {
  cleanupCurrent(current, { responseBody, abort });
  if (state.current === current) state.current = null;
}

export default cleanupPlayback;
