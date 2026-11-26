import __moduleDefault85 from "../audioLifecycle.mjs";
const cleanupCurrent = __moduleDefault85;

function cancelCurrent(state) {
  state.playbackGeneration = (state.playbackGeneration ?? 0) + 1;
  if (!state.current) return;
  cleanupCurrent(state.current);
  state.current = null;
}

export default cancelCurrent;
