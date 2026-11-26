import { expect, jest, test } from "@jest/globals";
import logHealthServerListening from "../../../src/config/health/startup-log.mjs";

test("logs the bound health server port", () => {
  const log = { info: jest.fn() };
  logHealthServerListening({
    server: { address: () => ({ port: 4321 }) },
    host: "127.0.0.1",
    fallbackPort: 0,
    log,
  });
  expect(log.info).toHaveBeenCalledWith("Health server listening", {
    host: "127.0.0.1",
    port: 4321,
  });
});
