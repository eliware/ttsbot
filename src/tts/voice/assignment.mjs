import __moduleDefault98 from "../../settings.mjs";
const userHasSettings = __moduleDefault98.userHasSettings;
const loadUserSettings = __moduleDefault98;
const saveUserSettings = __moduleDefault98.saveUserSettings;
import __moduleDefault99 from "../assignment-state.mjs";
const ensureAssignmentState = __moduleDefault99;
import __moduleDefault100 from "./policy.mjs";
const selectLeastUsedVoice = __moduleDefault100;

const AVAILABLE_VOICES = [
  "alloy",
  "ash",
  "coral",
  "echo",
  "fable",
  "nova",
  "onyx",
  "sage",
  "shimmer",
];

function createVoiceAssigner({
  hasSettings = userHasSettings,
  loadSettings = loadUserSettings,
  saveSettings = saveUserSettings,
  voices = AVAILABLE_VOICES,
  random = Math.random,
} = {}) {
  return async function assignVoice(guildId, userId, state) {
    if (await hasSettings(guildId, userId)) return;
    if (voices.length === 0) throw new RangeError("At least one voice is required");
    const voice = selectLeastUsedVoice({
      voices,
      assignments: state.assignedVoices ?? {},
      random,
    });
    const settings = await loadSettings(guildId, userId);
    settings.voice = voice;
    await saveSettings(guildId, userId, settings);
    ensureAssignmentState(state);
    if (!state.assignedUserOrder.includes(userId)) state.assignedUserOrder.push(userId);
    state.assignedVoices[userId] = voice;
  };
}

Object.assign(AVAILABLE_VOICES, { createVoiceAssigner });
export default AVAILABLE_VOICES;
