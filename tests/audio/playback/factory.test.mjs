import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault20 from "../../../src/audio/playback/factory.mjs";
const createPlaybackDependencies = __moduleDefault20;

describe("playback dependency factory", () => {
  test("uses default playback dependencies", () => {
    const dependencies = createPlaybackDependencies();
    expect(dependencies.now()).toEqual(expect.any(Number));
    expect(typeof dependencies.delay).toBe("function");
    expect(typeof dependencies.buildPipeline).toBe("function");
  });

  test("creates a pipeline builder and a lazy OpenAI client getter", () => {
    const client = {};
    const createClient = jest.fn(() => client);
    const dependencies = createPlaybackDependencies({
      createClient,
      createBuffer: () => ({}),
      createResource: () => ({}),
      streamType: { Raw: "raw" },
      ResamplerClass: class {},
      log: { error: jest.fn() },
    });

    expect(createClient).not.toHaveBeenCalled();
    expect(dependencies.getOpenAIClient()).toBe(client);
    expect(dependencies.getOpenAIClient()).toBe(client);
    expect(createClient).toHaveBeenCalledTimes(1);
    expect(typeof dependencies.buildPipeline).toBe("function");
  });
});
