const PCM_BYTES_PER_SECOND = 48_000 * 2 * 2;

function calculateJitterBufferTargetBytes(delayMs) {
  return Math.round((PCM_BYTES_PER_SECOND * delayMs) / 1000);
}

export default calculateJitterBufferTargetBytes;
