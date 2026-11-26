const timingKeys = {
  source: { data: "openaiFirstByteAt", end: "openaiLastByteAt" },
  resampler: { data: "resamplerFirstByteAt", end: "resamplerLastByteAt" },
};

function recordStreamTiming({ metrics, stream, event, now }) {
  const key = timingKeys[stream][event];
  if (event === "data" && metrics[key] != null) return null;
  const timestamp = now();
  metrics[key] = timestamp;
  return timestamp;
}

export default recordStreamTiming;
