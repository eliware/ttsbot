import { expect, jest, test } from "@jest/globals";
import __moduleDefault58 from "../../../src/discord/message/voice.mjs";
const assignMessageVoice = __moduleDefault58;

test("passes voice assignment details to the assignment fallback", async () => {
  const assignVoice = jest.fn();
  const log = { error: jest.fn() };
  const state = {};
  await assignMessageVoice({ assignVoice, guildId: "g", userId: "u", state, log });
  expect(assignVoice).toHaveBeenCalledWith("g", "u", state);
  expect(log.error).not.toHaveBeenCalled();
});
