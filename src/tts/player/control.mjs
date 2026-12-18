import __moduleDefault86 from "../cancellation.mjs";
const cancelCurrent = __moduleDefault86;

function stopGuildPlayer(state) {
  try {
    if (state.player) state.player.stop(true);
  } finally {
    cancelCurrent(state);
  }
}

export default stopGuildPlayer;
