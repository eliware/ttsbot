import __moduleDefault95 from "./state-factory.mjs";
const createGuildState = __moduleDefault95;

const guildStates = new Map();

function ensureGuildState(guildId) {
  if (!guildStates.has(guildId)) {
    guildStates.set(guildId, createGuildState({ guildId }));
  }
  return guildStates.get(guildId);
}

function getGuildStateIds() {
  return [...guildStates.keys()];
}

Object.assign(ensureGuildState, { getGuildStateIds });
export default ensureGuildState;
