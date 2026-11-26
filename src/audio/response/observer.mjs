import recordSpeechResponseTiming from "./timing.mjs";
import logSpeechResponse from "./log.mjs";

function observeSpeechResponse({ metrics, now, receivedAt, guildId, userId, hasBody, log }) {
  recordSpeechResponseTiming(metrics, now);
  logSpeechResponse({ log, metrics, receivedAt, guildId, userId, hasBody });
}

export default observeSpeechResponse;
