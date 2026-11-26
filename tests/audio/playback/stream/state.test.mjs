import { describe, expect, jest, test } from "@jest/globals";
import logPlaybackIdle from "../../../../src/audio/playback/stream/state.mjs";

describe("playback idle metrics", () => {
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
