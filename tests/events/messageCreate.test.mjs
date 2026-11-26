import { afterEach, describe, expect, jest, test } from "@jest/globals";

const hasSettings = jest.fn();
const loadSettings = jest.fn();
const saveSettings = jest.fn();
const getGuildVoiceAssignments = jest.fn(async () => ({}));
const ensureGuildState = jest.fn();
const enqueueSpeech = jest.fn();

jest.unstable_mockModule("../../src/settings.mjs", () => ({
  default: Object.assign(loadSettings, {
    userHasSettings: hasSettings,
    saveUserSettings: saveSettings,
    getGuildVoiceAssignments,
  }),
  userHasSettings: hasSettings,
  saveUserSettings: saveSettings,
  getGuildVoiceAssignments,
}));
jest.unstable_mockModule("../../src/tts/state.mjs", () => ({
  default: ensureGuildState,
}));
jest.unstable_mockModule("../../src/tts/queue.mjs", () => ({
  default: enqueueSpeech,
}));
const { default: messageCreate } = await import("../../events/messageCreate.mjs");

const log = { debug: jest.fn(), error: jest.fn() };

afterEach(() => {
  jest.clearAllMocks();
});

describe("messageCreate event", () => {
  test("ignores bot and direct messages", async () => {
    await messageCreate({ log }, { author: { bot: true }, guildId: "guild" });
    await messageCreate({ log }, { author: { bot: false }, guildId: null });
    expect(ensureGuildState).not.toHaveBeenCalled();
    expect(enqueueSpeech).not.toHaveBeenCalled();
  });

  test("ignores messages outside linked channel", async () => {
    ensureGuildState.mockReturnValue({ linkedTextChannelId: "linked" });
    await messageCreate(
      { log },
      {
        author: { bot: false, id: "user" },
        guildId: "guild",
        channelId: "other",
        content: "hello",
      },
    );
    expect(enqueueSpeech).not.toHaveBeenCalled();
  });

  test("ignores empty messages in the linked channel", async () => {
    ensureGuildState.mockReturnValue({ linkedTextChannelId: "linked" });
    await messageCreate(
      { log },
      {
        author: { bot: false, id: "user" },
        guildId: "guild",
        channelId: "linked",
        content: "   ",
      },
    );
    expect(enqueueSpeech).not.toHaveBeenCalled();
  });

  test("assigns a voice and queues linked messages", async () => {
    const state = { linkedTextChannelId: "linked", assignedUserOrder: [], assignedVoices: {} };
    ensureGuildState.mockReturnValue(state);
    hasSettings.mockResolvedValue(false);
    loadSettings.mockResolvedValue({ voice: "coral" });
    const message = {
      author: { bot: false, id: "user", tag: "user#1" },
      guildId: "guild",
      channelId: "linked",
      content: " hello ",
    };

    await messageCreate({ log }, message);

    expect(saveSettings).toHaveBeenCalledWith(
      "guild",
      "user",
      expect.objectContaining({ voice: expect.any(String) }),
    );
    expect(enqueueSpeech).toHaveBeenCalledWith(
      "guild",
      expect.objectContaining({
        text: "hello",
        userId: "user",
        userTag: "user#1",
        receivedAt: expect.any(Number),
      }),
    );
  });
  test("handles existing assignment state and voice usage counts", async () => {
    const state = {
      linkedTextChannelId: "linked",
      assignedUserOrder: ["user"],
      assignedVoices: { other: "alloy" },
    };
    ensureGuildState.mockReturnValue(state);
    hasSettings.mockResolvedValue(false);
    loadSettings.mockResolvedValue({});

    await messageCreate(
      { log },
      {
        author: { bot: false, id: "user", tag: "user#1" },
        guildId: "guild",
        channelId: "linked",
        content: "hello",
      },
    );

    expect(state.assignedUserOrder).toEqual(["user"]);
    expect(saveSettings).toHaveBeenCalled();
  });

  test("logs voice assignment failures and still queues the message", async () => {
    const state = { linkedTextChannelId: "linked", assignedUserOrder: [], assignedVoices: {} };
    ensureGuildState.mockReturnValue(state);
    hasSettings.mockRejectedValue(new Error("settings unavailable"));

    await messageCreate(
      { log },
      {
        author: { bot: false, id: "user", tag: "user#1" },
        guildId: "guild",
        channelId: "linked",
        content: "hello",
      },
    );

    expect(log.error).toHaveBeenCalledWith("Failed to assign user voice", expect.any(Error));
    expect(enqueueSpeech).toHaveBeenCalledWith("guild", expect.objectContaining({ text: "hello" }));
  });
});
