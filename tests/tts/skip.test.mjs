import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault85 from "../../src/tts/skip.mjs";
const createSkipAction = __moduleDefault85;

describe("skip action", () => {
  test("skips when the player has no runtime status", async () => {
    const state = { queue: [], current: null, player: { stop: jest.fn() } };
    await createSkipAction({ getGuildState: () => state, log: { debug: jest.fn() } })("guild");
    expect(state.player.stop).toHaveBeenCalledWith(true);
  });

  test("stops the player and cancels current audio", async () => {
    const current = { controller: { abort: jest.fn() } };
    const state = { queue: [], current, player: { state: { status: "playing" }, stop: jest.fn() } };
    const skip = createSkipAction({ getGuildState: () => state, log: { debug: jest.fn() } });
    await skip("guild");
    expect(state.player.stop).toHaveBeenCalledWith(true);
    expect(current.controller.abort).toHaveBeenCalled();
    expect(state.current).toBeNull();
  });
});
