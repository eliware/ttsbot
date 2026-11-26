import __moduleDefault95 from "./state/factory.mjs";
const createGuildState = __moduleDefault95;
import getGuildStateRegistry from "./state/registry.mjs";
const guildStates = getGuildStateRegistry();

function ensureGuildState(guildId) {
  if (!guildStates.has(guildId)) {
    guildStates.set(guildId, createGuildState({ guildId }));
  }
  return guildStates.get(guildId);
}

Object.assign(ensureGuildState, { getGuildStateIds: getGuildStateRegistry.getGuildStateIds });
export default ensureGuildState;
