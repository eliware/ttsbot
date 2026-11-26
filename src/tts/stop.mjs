import { log as defaultLog } from "@eliware/common";
import __moduleDefault96 from "./state.mjs";
const ensureGuildState = __moduleDefault96;
import __moduleDefault97 from "./player-control.mjs";
const stopGuildPlayer = __moduleDefault97;

function createStopAction({ getGuildState = ensureGuildState, log = defaultLog } = {}) {
  return async function stopAndClear(guildId) {
    const state = getGuildState(guildId);
    log.debug("Stopping and clearing TTS", {
      guildId,
      queueLength: state.queue.length,
      hasCurrent: Boolean(state.current),
      playerStatus: state.player.state.status,
    });
    state.stopping = true;
    state.queueGeneration = (state.queueGeneration ?? 0) + 1;
    state.queue = [];
    try {
      stopGuildPlayer(state);
      await state.processing;
    } finally {
      state.queue = [];
      state.stopping = false;
    }
  };
}

const stopAndClear = createStopAction();

Object.assign(createStopAction, { stopAndClear });
export default createStopAction;
