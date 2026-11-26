function createReplacementPattern(search) {
  const escaped = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "gi");
}

export default createReplacementPattern;
