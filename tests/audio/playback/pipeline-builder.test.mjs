import { expect, jest, test } from "@jest/globals";
import createPlaybackPipeline from "../../../src/audio/playback/pipeline-builder.mjs";

test("builds the audio pipeline with the supplied dependencies", () => {
  const buffer = { pipe: jest.fn(() => ({ buffered: true })) };
  const createBuffer = jest.fn(() => buffer);
  const createResource = jest.fn((stream, options) => ({ stream, options }));
  class Resampler {
    pipe(destination) {
      return destination;
    }
  }
  const options = {
    createBuffer,
    createResource,
    streamType: { Raw: "raw" },
    ResamplerClass: Resampler,
  };
  const createPipeline = createPlaybackPipeline(options);
  const source = { pipe: jest.fn(() => new Resampler()) };
  expect(createPipeline(source)).toEqual({
    source,
    resampler: expect.any(Resampler),
    jitterBuffer: buffer,
    resource: { stream: buffer, options: { inputType: "raw" } },
  });
  expect(createBuffer).toHaveBeenCalledTimes(1);
  expect(createResource).toHaveBeenCalledWith(buffer, { inputType: "raw" });
});
