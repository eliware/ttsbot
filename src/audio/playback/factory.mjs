import __moduleDefault15 from "../pipeline.mjs";
const createAudioPipeline = __moduleDefault15;
import __moduleDefault16 from "../client.mjs";
const createOpenAIClient = __moduleDefault16;
import __moduleDefault17 from "../../jitterBuffer.mjs";
const createJitterBuffer = __moduleDefault17;
import {
  createAudioResource,
  AudioPlayerStatus,
  StreamType,
  entersState,
  VoiceConnectionStatus,
} from "@discordjs/voice";
import { Resampler } from "@eliware/resampler";
import __moduleDefault18 from "../delay.mjs";
const sleep = __moduleDefault18;
import __moduleDefault19 from "../../ttsPolicies.mjs";
const isRetryableOpenAIError = __moduleDefault19;
const openAIRetryDelay = __moduleDefault19.openAIRetryDelay;
import { log as defaultLog } from "@eliware/common";

function createPlaybackDependencies(options = {}) {
  const {
    createClient,
    createBuffer = createJitterBuffer,
    createResource = createAudioResource,
    AudioStatus = AudioPlayerStatus,
    streamType = StreamType,
    waitForState = entersState,
    connectionStatus = VoiceConnectionStatus,
    ResamplerClass = Resampler,
    getUserSettings,
    replaceText,
    isRetryable = isRetryableOpenAIError,
    retryDelay = openAIRetryDelay,
    log = defaultLog,
    now = () => performance.now(),
    delay = sleep,
  } = options;
  return {
    AudioStatus,
    waitForState,
    connectionStatus,
    getUserSettings,
    replaceText,
    isRetryable,
    retryDelay,
    log,
    now,
    delay,
    buildPipeline: createAudioPipeline({
      createBuffer,
      createResource,
      streamType,
      ResamplerClass,
      log,
    }),
    getOpenAIClient: createOpenAIClient({ createClient }),
  };
}

export default createPlaybackDependencies;
