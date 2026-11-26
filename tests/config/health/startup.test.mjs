import { expect, jest, test } from "@jest/globals";
const defaultLog = { info: jest.fn() };
jest.unstable_mockModule("@eliware/common", () => ({ log: defaultLog }));
const { default: startHealthServer } = await import("../../../src/config/health/startup.mjs");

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

test("starts with default options and logger", async () => {
  const previousPort = process.env.HEALTH_PORT;
  process.env.HEALTH_PORT = "0";
  let health;
  try {
    health = await startHealthServer();
    expect(health.server.address().port).toBeGreaterThan(0);
    expect(defaultLog.info).toHaveBeenCalledWith(
      "Health server listening",
      expect.objectContaining({ host: "127.0.0.1" }),
    );
  } finally {
    if (health) await health.stop();
    if (previousPort === undefined) delete process.env.HEALTH_PORT;
    else process.env.HEALTH_PORT = previousPort;
  }
});
