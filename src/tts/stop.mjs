import { log as defaultLog } from "@eliware/common";
import __moduleDefault96 from "./state.mjs";
const ensureGuildState = __moduleDefault96;
import __moduleDefault97 from "./player-control.mjs";
const stopGuildPlayer = __moduleDefault97;
import applyQueueStopPolicy from "./queue/stop-policy.mjs";

function safeLog(log, method, ...values) {
  try {
    log[method](...values);
  } catch {}
}

function createStopAction({ getGuildState = ensureGuildState, log = defaultLog } = {}) {
  return async function stopAndClear(guildId) {
    const state = getGuildState(guildId);
    safeLog(log, "debug", "Stopping and clearing TTS", {
      guildId,
      queueLength: state.queue.length,
      hasCurrent: Boolean(state.current),
      playerStatus: state.player?.state?.status,
    });
    state.stopping = true;
    applyQueueStopPolicy(state, { advanceGeneration: true });
    try {
      try {
        stopGuildPlayer(state);
      } catch (error) {
        safeLog(log, "error", "Failed to stop current TTS player", error);
      }
      while (state.processing) {
        try {
          await state.processing;
        } catch (error) {
          safeLog(log, "error", "Queue processing failed during stop", error);
        }
      }
    } finally {
      applyQueueStopPolicy(state);
      state.stopping = false;
    }
  };
}

const stopAndClear = createStopAction();

Object.assign(createStopAction, { stopAndClear });
export default createStopAction;
