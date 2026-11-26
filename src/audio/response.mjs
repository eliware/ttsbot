import createResponseStream from "./response/stream.mjs";
import cleanupResponseBody from "./response/cleanup.mjs";
import __moduleDefault35 from "./response/cancellation.mjs";
const cancelAbortedSpeechResponse = __moduleDefault35;
import { log as defaultLog } from "@eliware/common";

function validateSpeechResponse({ result, signal, guildId, userId, log = defaultLog }) {
  if (result.aborted || result.failed) return null;
  const response = result.response;
  if (cancelAbortedSpeechResponse({ response, signal, guildId, userId, log })) return null;
  if (!response?.body) {
    log.error("OpenAI TTS response did not include an audio body");
    return null;
  }
  const source = createResponseStream(response.body);
  if (!source) {
    log.error("OpenAI TTS response body is not streamable");
    cleanupResponseBody(response.body);
    return null;
  }
  return { response, source };
}

export default validateSpeechResponse;
