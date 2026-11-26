import __moduleDefault86 from "./cancellation.mjs";
const cancelCurrent = __moduleDefault86;

function stopGuildPlayer(state) {
  if (state.player) state.player.stop(true);
  cancelCurrent(state);
}

export default stopGuildPlayer;
