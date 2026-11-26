import { describe, expect, test } from "@jest/globals";
import __moduleDefault37 from "../../../src/config/health/host.mjs";
const getHealthHost = __moduleDefault37;

describe("health host configuration", () => {
  test.each([
    [{}, "127.0.0.1"],
    [{ HEALTH_HOST: "0.0.0.0" }, "127.0.0.1"],
    [{ HEALTH_HOST: "0.0.0.0", HEALTH_DOCKER: "true" }, "0.0.0.0"],
    [{ HEALTH_HOST: "localhost" }, "localhost"],
    [{ HEALTH_HOST: "::1" }, "::1"],
    [{ HEALTH_HOST: "127.0.0.2" }, "127.0.0.2"],
    [{ HEALTH_HOST: "192.168.1.2" }, "127.0.0.1"],
    [{ HEALTH_HOST: " 127.0.0.1 " }, "127.0.0.1"],
    [{ HEALTH_HOST: "" }, "127.0.0.1"],
  ])("resolves %o to %s", (environment, expected) => {
    expect(getHealthHost(environment)).toBe(expected);
  });
});
