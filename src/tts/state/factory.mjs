import __moduleDefault94 from "../player/factory.mjs";
const createGuildAudioPlayer = __moduleDefault94;

function createGuildState({ guildId, createPlayer = createGuildAudioPlayer }) {
  return {
    connection: null,
    player: createPlayer({ guildId }),
    queue: [],
    playing: false,
    stopping: false,
    queueGeneration: 0,
    playbackGeneration: 0,
    processing: null,
    linkedTextChannelId: null,
    current: null,
  };
}

export default createGuildState;
