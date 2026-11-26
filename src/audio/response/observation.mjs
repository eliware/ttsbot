import __moduleDefault31 from "./metrics.mjs";
const recordSpeechResponseMetrics = __moduleDefault31;

function observeSpeechResponse({ metrics, now, receivedAt, guildId, userId, hasBody, log }) {
  recordSpeechResponseMetrics({ metrics, now, receivedAt, guildId, userId, hasBody, log });
}

export default observeSpeechResponse;
