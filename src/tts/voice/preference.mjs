async function saveVoicePreference({ guildId, userId, voice, loadSettings, saveSettings }) {
  const settings = await loadSettings(guildId, userId);
  settings.voice = voice;
  await saveSettings(guildId, userId, settings);
}

export default saveVoicePreference;
