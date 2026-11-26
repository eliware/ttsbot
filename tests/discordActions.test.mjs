import { expect, jest, test } from "@jest/globals";
import createDiscordActions from "../src/discordActions.mjs";

test("builds the command action set", () => {
  const actions = createDiscordActions({
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
  });
  expect(Object.keys(actions).sort()).toEqual(["join", "leave", "skip", "stop", "voice"]);
});
