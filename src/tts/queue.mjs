import { log } from "@eliware/common";
import __moduleDefault90 from "./processor.mjs";
const processQueue = __moduleDefault90.processQueue;
import __moduleDefault91 from "./state.mjs";
const ensureGuildState = __moduleDefault91;
async function enqueueSpeech(guildId, item) {
  const state = ensureGuildState(guildId);
  state.queue.push(item);
  log.debug("TTS queue updated", {
    guildId,
    queueLength: state.queue.length,
    userId: item.userId,
    textLength: item.text?.length,
  });
  if (!state.playing && !state.stopping)
    processQueue(guildId).catch((error) => log.error("Queue processing error", error));
}

export default enqueueSpeech;
