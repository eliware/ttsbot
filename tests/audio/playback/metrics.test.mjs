import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault21 from "../../../src/audio/playback/metrics.mjs";
const logPlaybackStarted = __moduleDefault21;
const logPlaybackIdle = __moduleDefault21.logPlaybackIdle;

describe("playback metrics", () => {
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

  test("records and logs playback idle timing and byte count", () => {
    const metrics = { requestStartedAt: 10, openaiFirstByteAt: 15 };
    const log = { debug: jest.fn() };
    logPlaybackIdle({
      metrics,
      getAudioBytes: () => 4,
      source: { readableEnded: true, destroyed: false },
      resampler: { readableEnded: false, destroyed: false },
      jitterBuffer: { readableEnded: false, destroyed: false },
      resource: { ended: false, readable: true },
      guildId: "g",
      userId: "u",
      log,
      now: () => 30,
    });
    expect(metrics.playbackIdleAt).toBe(30);
    expect(log.debug).toHaveBeenCalledWith(
      "Discord TTS playback idle",
      expect.objectContaining({
        audioBytes: 4,
        playbackTotalMs: 20,
        openaiToPlaybackIdleMs: 15,
        streamState: {
          openai: {
            ended: true,
            destroyed: false,
            bufferedBytes: undefined,
            flowing: undefined,
          },
          resampler: {
            ended: false,
            destroyed: false,
            readableBytes: undefined,
            writableBytes: undefined,
            waitingForDrain: undefined,
          },
          jitterBuffer: {
            ended: false,
            destroyed: false,
            readableBytes: undefined,
            writableBytes: undefined,
            waitingForDrain: undefined,
          },
          discordResource: { ended: false, readable: true },
        },
      }),
    );
  });
});
