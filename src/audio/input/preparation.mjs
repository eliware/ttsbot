import __moduleDefault5 from "../../settings.mjs";
const loadUserSettings = __moduleDefault5;
import __moduleDefault6 from "../../text/default-replacer.mjs";
const defaultReplaceText = __moduleDefault6;
import preserveTextOnReplacementFailure from "../../text/fallback.mjs";
import { log as defaultLog } from "@eliware/common";

async function prepareValidatedPlaybackInput({
  text,
  guildId,
  userId,
  state,
  waitForState,
  connectionStatus,
  getUserSettings = loadUserSettings,
  replaceText = defaultReplaceText,
  log = defaultLog,
}) {
  try {
    await waitForState(state.connection, connectionStatus.Ready, 10_000);
  } catch {
    log.warn("Voice connection was not ready for guild", guildId);
    return null;
  }
  const settings = await getUserSettings(guildId, userId);
  const inputText = await preserveTextOnReplacementFailure(
    String(text),
    () => replaceText(String(text)),
    log,
  );
  return { inputText, voice: settings.voice || "coral" };
}

export default prepareValidatedPlaybackInput;
