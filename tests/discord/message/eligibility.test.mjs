import { expect, jest, test } from "@jest/globals";
import getEligibleMessage from "../../../src/discord/message/eligibility.mjs";

const message = {
  author: { bot: false },
  guildId: "guild",
  channelId: "linked",
  content: " hello ",
};

test("returns linked state and normalized content for eligible messages", () => {
  const state = { linkedTextChannelId: "linked" };
  expect(getEligibleMessage({ message, getGuildState: () => state })).toEqual({
    state,
    content: "hello",
  });
});

test("rejects bot, direct, unlinked, and empty messages", () => {
  const getGuildState = jest.fn(() => ({ linkedTextChannelId: "linked" }));
  expect(
    getEligibleMessage({ message: { ...message, author: { bot: true } }, getGuildState }),
  ).toBe(null);
  expect(getEligibleMessage({ message: { ...message, guildId: null }, getGuildState })).toBe(null);
  expect(getEligibleMessage({ message: { ...message, channelId: "other" }, getGuildState })).toBe(
    null,
  );
  expect(getEligibleMessage({ message: { ...message, content: "  " }, getGuildState })).toBe(null);
  expect(
    getEligibleMessage({
      message: { ...message, content: `${" ".repeat(2001)}hello` },
      getGuildState,
    }),
  ).toBe(null);
  expect(getGuildState).toHaveBeenCalledTimes(2);
});
