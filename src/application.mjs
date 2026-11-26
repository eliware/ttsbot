import __moduleDefault2 from "./application/audio-cleanup.mjs";
const cleanupGuildAudio = __moduleDefault2;
import __moduleDefault3 from "./application/shutdown.mjs";
const createApplicationShutdown = __moduleDefault3;
import replaceClientShutdown from "./application/client-shutdown.mjs";

async function startDiscordApplication({
  startDiscordClient,
  startHealthServer,
  registerSignals,
  getVoiceConnection,
  ensureGuildState,
  stopAndClear,
  log,
}) {
  const health = await startHealthServer();
  let client;
  let discordShutdown;
  let startupPending = true;
  let finishStartup;
  const startupComplete = new Promise((resolve) => {
    finishStartup = resolve;
  });

  const { shutdown: shutdownApp, isShuttingDown } = createApplicationShutdown({
    health,
    startupComplete,
    isStartupPending: () => startupPending,
    getClient: () => client,
    getDiscordShutdown: () => discordShutdown,
    cleanupAudio: () =>
      cleanupGuildAudio({ client, stopAndClear, getVoiceConnection, ensureGuildState, log }),
    log,
  });

  try {
    registerSignals({ log, shutdownHook: shutdownApp });
    client = await startDiscordClient();
    discordShutdown = replaceClientShutdown(client, shutdownApp);
    startupPending = false;
    finishStartup();
    if (isShuttingDown()) {
      await shutdownApp();
      return client;
    }
    health.setReady(true);
    return client;
  } catch (error) {
    startupPending = false;
    finishStartup();
    await shutdownApp();
    throw error;
  }
}

export default startDiscordApplication;
