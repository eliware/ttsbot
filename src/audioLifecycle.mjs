import cleanupResponseBody from "./audio/response/cleanup/cleanup.mjs";

function cleanupCurrent(current, { responseBody, abort = true } = {}) {
  if (!current) return;
  if (abort) {
    try {
      current.controller?.abort?.();
    } catch {}
  }
  try {
    current.source?.destroy?.();
  } catch {}
  try {
    current.resampler?.destroy?.();
  } catch {}
  try {
    current.jitterBuffer?.destroy?.();
  } catch {}
  if (responseBody !== current.source) cleanupResponseBody(responseBody);
}

export default cleanupCurrent;
