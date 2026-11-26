import { describe, expect, jest, test } from "@jest/globals";
import logPlaybackStarted from "../../../src/audio/playback/start-metrics.mjs";

describe("playback start metrics", () => {
  test("omits connection timing when the receive time is unknown", () => {
    const log = { debug: jest.fn() };
    logPlaybackStarted({
      metrics: { requestStartedAt: 1 },
      receivedAt: null,
      guildId: "g",
      userId: "u",
      log,
      now: () => 2,
    });
    expect(log.debug).toHaveBeenCalledWith(
      "Discord audio playback started",
      expect.objectContaining({ discordToPlaybackMs: undefined }),
    );
  });

  test("records and logs playback start once", () => {
    const metrics = { requestStartedAt: 10 };
    const log = { debug: jest.fn() };
    const now = jest.fn(() => 30);
    const options = { metrics, receivedAt: 20, guildId: "g", userId: "u", log, now };
    expect(logPlaybackStarted(options)).toBe(true);
    expect(logPlaybackStarted(options)).toBe(false);
    expect(metrics.playbackFirstByteAt).toBe(30);
    expect(log.debug).toHaveBeenCalledTimes(1);
  });
});
