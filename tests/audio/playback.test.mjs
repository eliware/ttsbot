import { EventEmitter } from "node:events";
import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault22 from "../../src/audio/playback.mjs";
const createPlayback = __moduleDefault22;

class FakeStream extends EventEmitter {
  constructor() {
    super();
    this.destroy = jest.fn();
  }

  pipe(destination) {
    return destination;
  }
}

class FakeResampler extends FakeStream {
  constructor(options) {
    super();
    this.options = options;
  }
}

class FakePlayer extends EventEmitter {
  play(resource) {
    this.resource = resource;
    this.emit("play", resource);
  }
}

function createHarness({
  responses = [],
  settings = { voice: "nova" },
  replace,
  waitForState,
} = {}) {
  const log = { debug: jest.fn(), error: jest.fn(), warn: jest.fn() };
  const player = new FakePlayer();
  const connection = { subscribe: jest.fn() };
  const state = { connection, player, current: null };
  const speechCreate = jest.fn(async () => responses.shift());
  const createClient = jest.fn(() => ({ audio: { speech: { create: speechCreate } } }));
  const dependencies = {
    createClient,
    createBuffer: jest.fn(() => new FakeStream()),
    createResource: jest.fn((stream, options) => ({ stream, options })),
    AudioStatus: { Idle: "idle", Playing: "playing", Buffering: "buffering" },
    streamType: { Raw: "raw" },
    waitForState: waitForState ?? jest.fn(async () => {}),
    connectionStatus: { Ready: "ready" },
    ResamplerClass: FakeResampler,
    getUserSettings: jest.fn(async () => settings),
    replaceText: replace ?? jest.fn(async (text) => text),
    log,
    now: jest.fn(() => 100),
    delay: jest.fn(async () => {}),
  };
  return { dependencies, log, player, connection, state, speechCreate, createClient };
}

async function completePlayback(playText, harness, text = "hello", receivedAt = 50) {
  const started = new Promise((resolve) => harness.player.once("play", resolve));
  const completion = playText("guild", text, "user", "user#1", receivedAt, harness.state);
  await started;
  const current = harness.state.current;
  current.source.emit("data", Buffer.from("pcm"));
  current.source.emit("end");
  current.resampler.emit("data", Buffer.from("resampled"));
  current.resampler.emit("end");
  harness.player.emit("buffering");
  harness.player.emit("playing");
  harness.player.emit("playing");
  harness.player.emit("buffering");
  harness.player.emit("idle");
  await completion;
}

describe("TTS playback", () => {
  test("stops before requesting speech when the input is empty", async () => {
    const harness = createHarness();
    const playText = createPlayback(harness.dependencies);
    await expect(playText("guild", "", "user", "", 0, harness.state)).resolves.toBeUndefined();
    expect(harness.speechCreate).not.toHaveBeenCalled();
  });

  test("requests, streams, logs, and cleans up playback resources", async () => {
    const body = new FakeStream();
    const response = { body };
    const harness = createHarness({ responses: [response] });
    const playText = createPlayback(harness.dependencies);

    await completePlayback(playText, harness);

    expect(harness.createClient).toHaveBeenCalledTimes(1);
    expect(harness.speechCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        input: "hello",
        voice: "nova",
        model: "tts-1",
        response_format: "pcm",
        stream_format: "audio",
      }),
    );
    expect(harness.dependencies.createResource).toHaveBeenCalledWith(expect.any(FakeStream), {
      inputType: "raw",
    });
    expect(harness.connection.subscribe).toHaveBeenCalledWith(harness.player);
    expect(harness.log.warn).toHaveBeenCalledWith("Discord audio buffer underrun", {
      guildId: "guild",
      userId: "user",
    });
    expect(harness.log.debug).toHaveBeenCalledWith(
      "OpenAI TTS first audio byte",
      expect.any(Object),
    );
    expect(harness.log.debug).toHaveBeenCalledWith(
      "Discord audio playback started",
      expect.any(Object),
    );
  });

  test("caches one OpenAI client across queued playback", async () => {
    const harness = createHarness({
      responses: [{ body: new FakeStream() }, { body: new FakeStream() }],
    });
    const playText = createPlayback(harness.dependencies);

    await completePlayback(playText, harness, "first");
    await completePlayback(playText, harness, "second");

    expect(harness.createClient).toHaveBeenCalledTimes(1);
    expect(harness.speechCreate).toHaveBeenCalledTimes(2);
  });

  test("stops when OpenAI fails or cancels the request", async () => {
    const requestError = { status: 401 };
    const failed = createHarness({ responses: [] });
    failed.speechCreate.mockRejectedValue(requestError);
    const failedPlayText = createPlayback(failed.dependencies);
    await failedPlayText("guild", "hello", "user", "", 0, failed.state);
    expect(failed.log.error).toHaveBeenCalledWith("OpenAI TTS request error", requestError);
    expect(failed.state.current).toBeNull();

    const aborted = createHarness({ responses: [] });
    aborted.speechCreate.mockImplementation(() => {
      aborted.state.current.controller.abort();
      throw new Error("request aborted");
    });
    await createPlayback(aborted.dependencies)("guild", "hello", "user", "", 0, aborted.state);
    expect(aborted.log.debug).toHaveBeenCalledWith("OpenAI TTS request aborted", {
      guildId: "guild",
      userId: "user",
    });
    expect(aborted.state.current).toBeNull();
  });

  test("cleans playback resources when player setup throws", async () => {
    const body = new FakeStream();
    const harness = createHarness({ responses: [{ body }] });
    const setupError = new Error("player setup failed");
    harness.player.play = jest.fn(() => {
      throw setupError;
    });

    await expect(
      createPlayback(harness.dependencies)("guild", "hello", "user", "", 0, harness.state),
    ).rejects.toBe(setupError);

    expect(body.destroy).toHaveBeenCalled();
    expect(harness.state.current).toBeNull();
    expect(harness.player.listenerCount("idle")).toBe(0);
    expect(harness.player.listenerCount("playing")).toBe(0);
    expect(harness.player.listenerCount("buffering")).toBe(0);
  });

  test("cleans the response when pipeline construction throws", async () => {
    const body = new FakeStream();
    const harness = createHarness({ responses: [{ body }] });
    class FailedResampler {
      constructor() {
        throw new Error("pipeline setup failed");
      }
    }
    const dependencies = { ...harness.dependencies, ResamplerClass: FailedResampler };

    await expect(
      createPlayback(dependencies)("guild", "hello", "user", "", 0, harness.state),
    ).rejects.toThrow("pipeline setup failed");

    expect(body.destroy).toHaveBeenCalled();
    expect(harness.state.current).toBeNull();
  });

  test("preserves a newer playback request when setup fails", async () => {
    const body = new FakeStream();
    const harness = createHarness({ responses: [{ body }] });
    const newerRequest = { controller: new AbortController() };
    harness.connection.subscribe = jest.fn(() => {
      harness.state.current = newerRequest;
      throw new Error("subscription failed");
    });

    await expect(
      createPlayback(harness.dependencies)("guild", "hello", "user", "", 0, harness.state),
    ).rejects.toThrow("subscription failed");

    expect(harness.state.current).toBe(newerRequest);
    expect(body.destroy).toHaveBeenCalled();
  });
});
