import { expect, jest, test } from "@jest/globals";
import startHealthServer from "../../../src/config/health/startup.mjs";

test("starts on the configured health host", async () => {
  const previousPort = process.env.HEALTH_PORT;
  const previousHost = process.env.HEALTH_HOST;
  process.env.HEALTH_PORT = "0";
  process.env.HEALTH_HOST = "127.0.0.2";
  let health;
  try {
    health = await startHealthServer({ log: { info: jest.fn() } });
    expect(health.server.address().address).toBe("127.0.0.2");
  } finally {
    if (health) await health.stop();
    if (previousPort === undefined) delete process.env.HEALTH_PORT;
    else process.env.HEALTH_PORT = previousPort;
    if (previousHost === undefined) delete process.env.HEALTH_HOST;
    else process.env.HEALTH_HOST = previousHost;
  }
});
