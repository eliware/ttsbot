import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault40 from "../../../src/config/health/startup-log.mjs";
const logHealthServerListening = __moduleDefault40;

describe("health startup logger", () => {
  test("logs the bound host and port", () => {
    const log = { info: jest.fn() };
    logHealthServerListening({ log, host: "127.0.0.1", port: 3040 });
    expect(log.info).toHaveBeenCalledWith("Health server listening", {
      host: "127.0.0.1",
      port: 3040,
    });
  });
});
