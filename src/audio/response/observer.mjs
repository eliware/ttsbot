import recordSpeechResponseTiming from "./timing.mjs";
import logSpeechResponse from "./log.mjs";

function observeSpeechResponse({ result, metrics, now, receivedAt, guildId, userId, log }) {
  if (!result || result.aborted || result.failed) return;
  recordSpeechResponseTiming(metrics, now);
  logSpeechResponse({
    log,
    metrics,
    receivedAt,
    guildId,
    userId,
    hasBody: Boolean(result.response?.body),
  });
}

export default observeSpeechResponse;
