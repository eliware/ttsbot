import { describe, expect, test } from "@jest/globals";
import __moduleDefault67 from "../src/settings.mjs";
const loadUserSettings = __moduleDefault67;
const saveUserSettings = __moduleDefault67.saveUserSettings;
const userHasSettings = __moduleDefault67.userHasSettings;
const getGuildVoiceAssignments = __moduleDefault67.getGuildVoiceAssignments;

const guildId = `test-guild-${process.pid}`;
const userId = `test-user-${process.pid}`;

describe("settings", () => {
  test("returns defaults for missing settings", async () => {
    expect(await loadUserSettings(guildId, userId)).toEqual({ voice: "coral" });
    expect(await userHasSettings(guildId, userId)).toBe(false);
  });

  test("saves and loads in-memory settings", async () => {
    const settings = { voice: "alloy" };
    await saveUserSettings(guildId, userId, settings);
    expect(await userHasSettings(guildId, userId)).toBe(true);
    expect(await loadUserSettings(guildId, userId)).toEqual(settings);
  });

  test("lists saved voice choices only for the requested guild", async () => {
    await saveUserSettings(guildId, userId, { voice: "alloy" });
    await saveUserSettings(guildId, `${userId}-default`, {});
    await saveUserSettings(`${guildId}-other`, userId, { voice: "nova" });
    expect(await getGuildVoiceAssignments(guildId)).toEqual({
      [userId]: "alloy",
      [`${userId}-default`]: "coral",
    });
  });
});
