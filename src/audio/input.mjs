import __moduleDefault7 from "./input/validation.mjs";
const validatePlaybackInput = __moduleDefault7;
import prepareValidatedPlaybackInput from "./input/preparation.mjs";
import { log as defaultLog } from "@eliware/common";

async function preparePlaybackInput({
  text,
  state,
  guildId,
  userId,
  waitForState,
  connectionStatus,
  getUserSettings,
  replaceText,
  log = defaultLog,
}) {
  if (!validatePlaybackInput({ text, state, guildId, log })) return null;
  return prepareValidatedPlaybackInput({
    text,
    guildId,
    userId,
    state,
    waitForState,
    connectionStatus,
    getUserSettings,
    replaceText,
    log,
  });
}

export default preparePlaybackInput;
