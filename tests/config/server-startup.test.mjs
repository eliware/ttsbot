import { expect, jest, test } from "@jest/globals";
const defaultLog = { info: jest.fn() };
jest.unstable_mockModule("@eliware/common", () => ({ log: defaultLog }));
const { default: startConfiguredHealthServer } =
  await import("../../src/config/server-startup.mjs");

test("starts the health server on the configured port and local interface", async () => {
  const health = {
    server: { address: () => ({ port: 4321 }) },
    start: jest.fn(async () => {}),
  };
  const createServer = jest.fn(() => health);
  const log = { info: jest.fn() };
  await expect(startConfiguredHealthServer(4321, createServer, undefined, log)).resolves.toBe(
    health,
  );
  expect(createServer).toHaveBeenCalledWith({ port: 4321, host: "127.0.0.1" });
  expect(health.start).toHaveBeenCalledTimes(1);
  expect(log.info).toHaveBeenCalledWith("Health server listening", {
    host: "127.0.0.1",
    port: 4321,
  });
});

test("uses a configured health host", async () => {
  const createServer = jest.fn(() => ({
    server: { address: () => null },
    start: jest.fn(async () => {}),
  }));
  await startConfiguredHealthServer(4321, createServer, "0.0.0.0");
  expect(createServer).toHaveBeenCalledWith({ port: 4321, host: "0.0.0.0" });
  expect(defaultLog.info).toHaveBeenCalledWith("Health server listening", {
    host: "0.0.0.0",
    port: 4321,
  });
});

test("creates and starts the default health server", async () => {
  const health = await startConfiguredHealthServer(0, undefined, "127.0.0.1", {
    info: jest.fn(),
  });
  try {
    expect(health.server.address().port).toBeGreaterThan(0);
  } finally {
    await health.stop();
  }
});
