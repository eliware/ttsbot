import __moduleDefault58 from "./discord/voice-settings.mjs";
const createVoiceSettingsAction = __moduleDefault58;
import __moduleDefault59 from "./discord/join.mjs";
const createJoinAction = __moduleDefault59;
import __moduleDefault60 from "./discord/leave.mjs";
const createLeaveAction = __moduleDefault60;
import __moduleDefault61 from "./discord/playback.mjs";
const createPlaybackActions = __moduleDefault61;
import AVAILABLE_VOICES from "./tts/voice/assignment.mjs";

function createDiscordActions({ log }) {
  const setVoice = createVoiceSettingsAction({ log });
  const join = createJoinAction({ log });
  const leave = createLeaveAction({ log });
  const playback = createPlaybackActions({ log });
  return {
    join,
    leave,
    voice: setVoice,
    ...playback,
  };
}

Object.assign(AVAILABLE_VOICES, { createDiscordActions });
export default AVAILABLE_VOICES;
