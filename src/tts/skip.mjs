import { log as defaultLog } from "@eliware/common";
import __moduleDefault92 from "./state.mjs";
const ensureGuildState = __moduleDefault92;
import __moduleDefault93 from "./player-control.mjs";
const stopGuildPlayer = __moduleDefault93;

function createSkipAction({ getGuildState = ensureGuildState, log = defaultLog } = {}) {
  return async function skipCurrent(guildId) {
    const state = getGuildState(guildId);
    log.debug("Skipping current TTS", {
      guildId,
      queueLength: state.queue.length,
      hasCurrent: Boolean(state.current),
      playerStatus: state.player?.state?.status,
    });
    stopGuildPlayer(state);
  };
}

const skipCurrent = createSkipAction();

Object.assign(createSkipAction, { skipCurrent });
export default createSkipAction;
