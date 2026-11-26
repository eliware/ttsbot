function selectVoiceCandidate(candidates, random = Math.random) {
  const index = Math.max(
    0,
    Math.min(candidates.length - 1, Math.floor(random() * candidates.length)),
  );
  return candidates[index];
}

export default selectVoiceCandidate;
