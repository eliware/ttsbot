import __moduleDefault32 from "./stream/converter.mjs";
const toNodeReadable = __moduleDefault32;
import __moduleDefault33 from "./response/observation.mjs";
const observeSpeechResponse = __moduleDefault33;
import __moduleDefault34 from "../audioLifecycle.mjs";
const cancelResponseBody = __moduleDefault34.cancelResponseBody;
import __moduleDefault35 from "./response/cancellation.mjs";
const cancelAbortedSpeechResponse = __moduleDefault35;
import { log as defaultLog } from "@eliware/common";

function validateSpeechResponse({
  result,
  signal,
  receivedAt,
  metrics,
  now,
  guildId,
  userId,
  log = defaultLog,
}) {
  if (result.aborted || result.failed) return null;
  const response = result.response;
  observeSpeechResponse({
    metrics,
    now,
    receivedAt,
    guildId,
    userId,
    hasBody: Boolean(response?.body),
    log,
  });
  if (cancelAbortedSpeechResponse({ response, signal, guildId, userId, log })) return null;
  if (!response?.body) {
    log.error("OpenAI TTS response did not include an audio body");
    return null;
  }
  const source = toNodeReadable(response.body);
  if (!source || typeof source.pipe !== "function") {
    log.error("OpenAI TTS response body is not streamable");
    cancelResponseBody(response.body);
    return null;
  }
  return { response, source };
}

export default validateSpeechResponse;
