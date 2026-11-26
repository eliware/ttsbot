import { log, registerHandlers, registerSignals } from "@eliware/common";
import { getVoiceConnection } from "@discordjs/voice";
import setupProcess from "./startup/process-setup.mjs";
import __moduleDefault68 from "./warnings/listener.mjs";
const registerNodeWarningListener = __moduleDefault68;
import __moduleDefault69 from "./config/required-settings.mjs";
const hasRequiredSettings = __moduleDefault69.hasRequiredSettings;
import __moduleDefault71 from "./discordClient.mjs";
const startDiscordClient = __moduleDefault71;
import __moduleDefault72 from "./config/health/startup.mjs";
const startHealthServer = __moduleDefault72;
import __moduleDefault73 from "./tts/state.mjs";
const ensureGuildState = __moduleDefault73;
import __moduleDefault74 from "./tts/stop.mjs";
const stopAndClear = __moduleDefault74.stopAndClear;
import __moduleDefault75 from "./application.mjs";
const startDiscordApplication = __moduleDefault75;

async function startMain({
  env = process.env,
  logger = log,
  registerWarning = registerNodeWarningListener,
  registerErrorHandlers = registerHandlers,
  registerShutdownSignals = registerSignals,
  validateSettings = hasRequiredSettings,
  connectDiscord = startDiscordClient,
  startHealth = startHealthServer,
  getConnection = getVoiceConnection,
  ensureState = ensureGuildState,
  stopAudio = stopAndClear,
  startApplication = startDiscordApplication,
  exit = (code) => process.exit(code),
  setExitCode = (code) => {
    process.exitCode = code;
  },
} = {}) {
  setupProcess({ logger, env, registerWarning, registerErrorHandlers });

  if (!validateSettings(env)) {
    logger.error(
      "Missing DISCORD_CLIENT_ID, DISCORD_TOKEN, or OPENAI_API_KEY in environment. See .env.example",
    );
    exit(1);
    return;
  }

  logger.info("TTS POC starting...");
  try {
    return await startApplication({
      startDiscordClient: connectDiscord,
      startHealthServer: startHealth,
      registerSignals: registerShutdownSignals,
      getVoiceConnection: getConnection,
      ensureGuildState: ensureState,
      stopAndClear: stopAudio,
      log: logger,
    });
  } catch (error) {
    logger.error("Failed to start Discord client", error);
    setExitCode(1);
  }
}

export default startMain;
