import { expect, jest, test } from "@jest/globals";
import __moduleDefault48 from "../../../src/discord/interaction-log/ignored.mjs";
const logIgnoredInteraction = __moduleDefault48;

test("logs ignored interactions", () => {
  const log = { debug: jest.fn() };
  logIgnoredInteraction(log, { type: 3, customId: "x", channelId: "channel" });
  expect(log.debug).toHaveBeenCalledWith("Ignoring non-command interaction", {
    type: 3,
    customId: "x",
    channelId: "channel",
  });
});
