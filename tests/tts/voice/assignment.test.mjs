import { describe, expect, jest, test } from "@jest/globals";
import createVoiceAssigner from "../../../src/tts/voice/assignment.mjs";
import voices from "../../../src/tts/voice/voices.mjs";

describe("voice assignment", () => {
  test("provides the configured voice list", () => {
    expect(voices).toContain("coral");
  });

  test("assigns a voice and persists it", async () => {
    const loadSettings = jest.fn(async () => ({}));
    const saveSettings = jest.fn(async () => {});
    const assignVoice = createVoiceAssigner({
      hasSettings: async () => false,
      loadSettings,
      saveSettings,
      voices: ["a"],
    });
    const state = {};

    await assignVoice("guild", "next", state);

    expect(state.assignedUserOrder).toEqual(["next"]);
    expect(state.assignedVoices.next).toBe("a");
    expect(loadSettings).toHaveBeenCalledWith("guild", "next");
    expect(saveSettings).toHaveBeenCalledTimes(1);
  });

  test("keeps saved settings and skips repeated allocation", async () => {
    const hasSettings = jest.fn(async () => true);
    const saveSettings = jest.fn();
    const state = {};
    await createVoiceAssigner({ hasSettings, saveSettings })("guild", "user", state);
    expect(hasSettings).toHaveBeenCalledWith("guild", "user");
    expect(saveSettings).not.toHaveBeenCalled();
    expect(state).toEqual({});
  });

  test("does not mutate or save when no voices are available", async () => {
    const state = {};
    const saveSettings = jest.fn();
    const assignVoice = createVoiceAssigner({
      hasSettings: async () => false,
      saveSettings,
      voices: [],
    });
    await expect(assignVoice("guild", "user", state)).rejects.toThrow(
      "At least one voice is required",
    );
    expect(state).toEqual({});
    expect(saveSettings).not.toHaveBeenCalled();
  });

  test("does not record a voice when saving the preference fails", async () => {
    const state = {};
    const error = new Error("settings unavailable");
    const assignVoice = createVoiceAssigner({
      hasSettings: async () => false,
      loadSettings: async () => ({}),
      saveSettings: async () => {
        throw error;
      },
      voices: ["a"],
    });
    await expect(assignVoice("guild", "user", state)).rejects.toBe(error);
    expect(state).toEqual({});
  });
});
