import { expect, jest, test } from "@jest/globals";
import __moduleDefault55 from "../../src/discord/leave.mjs";
const createLeaveAction = __moduleDefault55;

test("leaves a connection and clears guild state", async () => {
  const connection = { destroy: jest.fn() };
  const state = {
    connection,
    linkedTextChannelId: "text",
    player: { stop: jest.fn() },
    queue: ["queued"],
  };
  const stopAndClear = jest.fn(async () => {
    state.queue = [];
    state.player.stop(true);
  });
  const interaction = {
    guildId: "guild",
    user: { id: "user" },
    reply: jest.fn(async () => {}),
  };

  await createLeaveAction({
    log: { debug: jest.fn(), error: jest.fn() },
    getConnection: () => connection,
    getGuildState: () => state,
    stopAndClear,
  })(interaction);

  expect(stopAndClear).toHaveBeenCalledWith("guild");
  expect(state.player.stop).toHaveBeenCalledWith(true);
  expect(connection.destroy).toHaveBeenCalled();
  expect(state).toMatchObject({ connection: null, linkedTextChannelId: null, queue: [] });
});

test("reports when there is no voice connection", async () => {
  const interaction = { guildId: "g", user: { id: "u" }, reply: jest.fn() };
  const leave = createLeaveAction({
    log: { debug: jest.fn() },
    getConnection: () => null,
    getGuildState: async () => ({}),
    stopAndClear: jest.fn(),
  });
  await leave(interaction);
  expect(interaction.reply).toHaveBeenCalledWith({
    content: "I am not in a voice channel.",
    flags: 64,
  });
});

test("disconnects and clears state when stopping audio fails", async () => {
  const error = new Error("audio stop failed");
  const connection = { destroy: jest.fn() };
  const state = { connection, linkedTextChannelId: "text", queue: ["queued"] };
  const interaction = { guildId: "g", user: { id: "u" }, reply: jest.fn() };
  const log = { debug: jest.fn(), error: jest.fn() };
  await createLeaveAction({
    log,
    getConnection: () => connection,
    getGuildState: () => state,
    stopAndClear: async () => {
      throw error;
    },
  })(interaction);
  expect(log.error).toHaveBeenCalledWith("Failed to stop guild audio before leave", error);
  expect(connection.destroy).toHaveBeenCalledTimes(1);
  expect(state).toMatchObject({ connection: null, linkedTextChannelId: null, queue: [] });
});

test("uses default state and stop handlers for a connected voice session", async () => {
  const connection = { destroy: jest.fn() };
  const interaction = {
    guildId: "default-leave-guild",
    user: { id: "u" },
    reply: jest.fn(async () => {}),
  };
  await createLeaveAction({
    log: { debug: jest.fn() },
    getConnection: () => connection,
  })(interaction);
  expect(connection.destroy).toHaveBeenCalledTimes(1);
  expect(interaction.reply).toHaveBeenCalledWith("Left the voice channel and cleared state.");
});
