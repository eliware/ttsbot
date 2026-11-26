import { expect, jest, test } from "@jest/globals";
import __moduleDefault51 from "../../../src/discord/interaction-log/unknown.mjs";
const logUnknownInteractionCommand = __moduleDefault51;

test("warns about unknown commands", () => {
  const log = { warn: jest.fn() };
  logUnknownInteractionCommand(log, { commandName: "missing" });
  expect(log.warn).toHaveBeenCalledWith("Unknown Discord command", { command: "missing" });
});
