import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault59 from "../../src/discord/playback.mjs";
const createPlaybackActions = __moduleDefault59;

describe("Discord playback actions", () => {
  test("runs default queue actions", async () => {
    const actions = createPlaybackActions({ log: { debug: jest.fn() } });
    const interaction = { guildId: "coverage-guild", user: { id: "user" }, reply: jest.fn() };
    await actions.skip(interaction);
    await actions.stop(interaction);
    expect(interaction.reply).toHaveBeenCalledTimes(2);
  });

  test("skips the current audio and acknowledges the command", async () => {
    const skip = jest.fn(async () => {});
    const log = { debug: jest.fn() };
    const interaction = { guildId: "guild", user: { id: "user" }, reply: jest.fn(async () => {}) };
    const actions = createPlaybackActions({ log, skip });
    await actions.skip(interaction);
    expect(skip).toHaveBeenCalledWith("guild");
    expect(interaction.reply).toHaveBeenCalledWith({
      content: "Skipped current message (if any).",
      flags: 64,
    });
    expect(log.debug).toHaveBeenCalledTimes(2);
  });

  test("stops playback and acknowledges the command", async () => {
    const stop = jest.fn(async () => {});
    const interaction = { guildId: "guild", user: { id: "user" }, reply: jest.fn(async () => {}) };
    await createPlaybackActions({ log: { debug: jest.fn() }, stop }).stop(interaction);
    expect(stop).toHaveBeenCalledWith("guild");
    expect(interaction.reply).toHaveBeenCalledWith({
      content: "Stopped playback and cleared queue.",
      flags: 64,
    });
  });
});
