import { expect, jest, test } from "@jest/globals";
import __moduleDefault47 from "../../../src/discord/interaction-log/completed.mjs";
const logCompletedInteraction = __moduleDefault47;

test("logs completed commands", () => {
  const log = { debug: jest.fn() };
  logCompletedInteraction(log, { guildId: "g", user: { id: "u" }, commandName: "join" });
  expect(log.debug).toHaveBeenCalledWith("Discord command completed", {
    guildId: "g",
    userId: "u",
    command: "join",
  });
});
