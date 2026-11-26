import selectVoiceCandidate from "./candidate-selection.mjs";

function selectLeastUsedVoice({ voices, assignments, random = Math.random }) {
  if (voices.length === 0) throw new RangeError("At least one voice is required");
  const usage = new Map(voices.map((voice) => [voice, 0]));
  for (const voice of Object.values(assignments)) {
    if (usage.has(voice)) usage.set(voice, usage.get(voice) + 1);
  }
  const leastUsed = Math.min(...usage.values());
  const candidates = voices.filter((voice) => usage.get(voice) === leastUsed);
  return selectVoiceCandidate(candidates, random);
}

export default selectLeastUsedVoice;
