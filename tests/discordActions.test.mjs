import { expect, jest, test } from "@jest/globals";
import __moduleDefault61 from "../src/discordActions.mjs";
const AVAILABLE_VOICES = __moduleDefault61;
const createDiscordActions = __moduleDefault61.createDiscordActions;

test("builds the command action set and exports available voices", () => {
  const actions = createDiscordActions({
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
  });
  expect(Object.keys(actions).sort()).toEqual(["join", "leave", "skip", "stop", "voice"]);
  expect(AVAILABLE_VOICES).toContain("coral");
});
