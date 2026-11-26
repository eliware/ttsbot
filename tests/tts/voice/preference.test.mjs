import { expect, jest, test } from "@jest/globals";
import saveVoicePreference from "../../../src/tts/voice/preference.mjs";

test("loads, updates, and saves a voice preference", async () => {
  const settings = { volume: 0.5 };
  const loadSettings = jest.fn(async () => settings);
  const saveSettings = jest.fn(async () => {});
  await saveVoicePreference({
    guildId: "guild",
    userId: "user",
    voice: "nova",
    loadSettings,
    saveSettings,
  });
  expect(loadSettings).toHaveBeenCalledWith("guild", "user");
  expect(saveSettings).toHaveBeenCalledWith("guild", "user", { volume: 0.5, voice: "nova" });
});
