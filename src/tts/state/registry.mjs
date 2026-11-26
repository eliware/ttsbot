const guildStates = new Map();

function getGuildStateRegistry() {
  return guildStates;
}

function getGuildStateIds() {
  return [...guildStates.keys()];
}

Object.assign(getGuildStateRegistry, { getGuildStateIds });
export default getGuildStateRegistry;
