import __moduleDefault8 from "../jitterBuffer.mjs";
const createJitterBuffer = __moduleDefault8;
import { createAudioResource, StreamType } from "@discordjs/voice";
import { Resampler } from "@eliware/resampler";

function createAudioPipeline({
  createBuffer = createJitterBuffer,
  createResource = createAudioResource,
  streamType = StreamType,
  ResamplerClass = Resampler,
}) {
  return function createPipeline(source) {
    const resampler = new ResamplerClass({
      inRate: 24000,
      outRate: 48000,
      inChannels: 1,
      outChannels: 2,
      filterWindow: 8,
      volume: 1,
    });
    const jitterBuffer = createBuffer();
    const pcmStream = source.pipe(resampler).pipe(jitterBuffer);
    const resource = createResource(pcmStream, { inputType: streamType.Raw });
    return { source, resampler, jitterBuffer, resource };
  };
}

export default createAudioPipeline;
