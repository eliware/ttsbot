import __moduleDefault29 from "./timing.mjs";
const recordSpeechResponseTiming = __moduleDefault29;
import __moduleDefault30 from "./log.mjs";
const logSpeechResponse = __moduleDefault30;

function recordSpeechResponseMetrics({ metrics, now, receivedAt, guildId, userId, hasBody, log }) {
  recordSpeechResponseTiming(metrics, now);
  logSpeechResponse({ log, metrics, receivedAt, guildId, userId, hasBody });
}

export default recordSpeechResponseMetrics;
