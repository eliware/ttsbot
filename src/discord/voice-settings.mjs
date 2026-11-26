import __moduleDefault56 from "../settings.mjs";
const loadUserSettings = __moduleDefault56;
const saveUserSettings = __moduleDefault56.saveUserSettings;
import __moduleDefault57 from "../tts/voice/assignment.mjs";
const AVAILABLE_VOICES = __moduleDefault57;

function createVoiceSettingsAction({
  log,
  loadSettings = loadUserSettings,
  saveSettings = saveUserSettings,
  voices = AVAILABLE_VOICES,
}) {
  return async function setVoice(interaction, voice) {
    if (!voices.includes(voice)) {
      await interaction.reply({ content: "Choose a supported voice.", flags: 64 });
      return;
    }
    log.debug("Voice command started", {
      guildId: interaction.guildId,
      userId: interaction.user?.id,
      voice,
    });
    const settings = await loadSettings(interaction.guildId, interaction.user.id);
    settings.voice = voice;
    await saveSettings(interaction.guildId, interaction.user.id, settings);
    await interaction.reply({ content: `Saved voice: ${voice}`, flags: 64 });
    log.debug("Voice command completed", {
      guildId: interaction.guildId,
      userId: interaction.user?.id,
      voice,
    });
  };
}

export default createVoiceSettingsAction;
