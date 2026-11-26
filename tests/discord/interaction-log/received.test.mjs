import { expect, jest, test } from "@jest/globals";
import __moduleDefault50 from "../../../src/discord/interaction-log/received.mjs";
const logReceivedInteraction = __moduleDefault50;

test("logs received command details", () => {
  const log = { debug: jest.fn() };
  logReceivedInteraction(log, {
    guildId: "g",
    channelId: "c",
    user: { id: "u" },
    commandName: "join",
  });
  expect(log.debug).toHaveBeenCalledWith("Discord command received", {
    guildId: "g",
    channelId: "c",
    userId: "u",
    command: "join",
  });
});
