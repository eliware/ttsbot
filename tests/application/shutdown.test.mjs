import { expect, jest, test } from "@jest/globals";
import __moduleDefault8 from "../../src/application/shutdown.mjs";
const createApplicationShutdown = __moduleDefault8;

function makeShutdown({ client = {}, startupPending = false, healthError, discordError } = {}) {
  const health = {
    setReady: jest.fn(),
    stop: jest.fn(async () => {
      if (healthError) throw healthError;
    }),
  };
  const cleanupAudio = jest.fn();
  const shutdownDiscord = jest.fn(async () => {
    if (discordError) throw discordError;
  });
  const log = { warn: jest.fn() };
  const startupComplete = Promise.resolve();
  return {
    shutdown: createApplicationShutdown({
      health,
      startupComplete,
      isStartupPending: () => startupPending,
      getClient: () => client,
      getDiscordShutdown: () => shutdownDiscord,
      cleanupAudio,
      log,
    }),
    health,
    cleanupAudio,
    shutdownDiscord,
    log,
  };
}

test("cleans audio state but skips Discord shutdown when the client is absent", async () => {
  const value = makeShutdown({ client: null });
  await value.shutdown.shutdown();
  expect(value.cleanupAudio).toHaveBeenCalledTimes(1);
  expect(value.shutdownDiscord).not.toHaveBeenCalled();
});
