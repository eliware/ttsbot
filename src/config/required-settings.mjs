const REQUIRED_SETTINGS = ["DISCORD_CLIENT_ID", "DISCORD_TOKEN", "OPENAI_API_KEY"];

function hasRequiredSettings(environment) {
  return REQUIRED_SETTINGS.every((name) => Boolean(environment[name]));
}

Object.assign(REQUIRED_SETTINGS, { hasRequiredSettings });
export default REQUIRED_SETTINGS;
