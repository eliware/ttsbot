const settings = new Map();

function key(guildId, userId) {
  return `${guildId}:${userId}`;
}

async function loadUserSettings(guildId, userId) {
  return { voice: "coral", ...settings.get(key(guildId, userId)) };
}

async function saveUserSettings(guildId, userId, value) {
  settings.set(key(guildId, userId), { ...value });
}

async function userHasSettings(guildId, userId) {
  return settings.has(key(guildId, userId));
}

async function getGuildVoiceAssignments(guildId) {
  const prefix = `${guildId}:`;
  return Object.fromEntries(
    [...settings]
      .filter(([settingsKey]) => settingsKey.startsWith(prefix))
      .map(([settingsKey, value]) => [settingsKey.slice(prefix.length), value.voice || "coral"]),
  );
}

Object.assign(loadUserSettings, { saveUserSettings, userHasSettings, getGuildVoiceAssignments });
export default loadUserSettings;
