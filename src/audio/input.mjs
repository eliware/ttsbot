import __moduleDefault5 from "../settings.mjs";
const loadUserSettings = __moduleDefault5;
import __moduleDefault6 from "../text/default-replacer.mjs";
const defaultReplaceText = __moduleDefault6;
import { log as defaultLog } from "@eliware/common";
import __moduleDefault7 from "./input-validation.mjs";
const validatePlaybackInput = __moduleDefault7;

async function preparePlaybackInput({
  text,
  state,
  guildId,
  userId,
  waitForState,
  connectionStatus,
  getUserSettings = loadUserSettings,
  replaceText = defaultReplaceText,
  log = defaultLog,
}) {
  if (!validatePlaybackInput({ text, state, guildId, log })) return null;
  try {
    await waitForState(state.connection, connectionStatus.Ready, 10_000);
  } catch {
    log.warn("Voice connection was not ready for guild", guildId);
    return null;
  }
  const settings = await getUserSettings(guildId, userId);
  let inputText = String(text);
  try {
    inputText = await replaceText(inputText);
  } catch (error) {
    log.error("Replacements error", error);
  }
  return { inputText, voice: settings.voice || "coral" };
}

export default preparePlaybackInput;
