import __moduleDefault98 from "../../settings.mjs";
const userHasSettings = __moduleDefault98.userHasSettings;
const loadUserSettings = __moduleDefault98;
const saveUserSettings = __moduleDefault98.saveUserSettings;
const getGuildVoiceAssignments = __moduleDefault98.getGuildVoiceAssignments;
import __moduleDefault100 from "./policy.mjs";
const selectLeastUsedVoice = __moduleDefault100;
import AVAILABLE_VOICES from "./voices.mjs";
import recordVoiceAssignment from "./assignment-recording.mjs";
import saveVoicePreference from "./preference.mjs";

function createVoiceAssigner({
  hasSettings = userHasSettings,
  loadSettings = loadUserSettings,
  saveSettings = saveUserSettings,
  getVoiceAssignments = getGuildVoiceAssignments,
  voices = AVAILABLE_VOICES,
  random = Math.random,
} = {}) {
  return async function assignVoice(guildId, userId, state) {
    if (await hasSettings(guildId, userId)) {
      const settings = await loadSettings(guildId, userId);
      recordVoiceAssignment(state, userId, settings.voice || "coral");
      return;
    }
    if (voices.length === 0) throw new RangeError("At least one voice is required");
    const savedAssignments = await getVoiceAssignments(guildId);
    const voice = selectLeastUsedVoice({
      voices,
      assignments: { ...savedAssignments, ...state.assignedVoices },
      random,
    });
    await saveVoicePreference({ guildId, userId, voice, loadSettings, saveSettings });
    recordVoiceAssignment(state, userId, voice);
  };
}

export default createVoiceAssigner;
