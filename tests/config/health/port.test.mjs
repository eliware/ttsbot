import { describe, expect, test } from "@jest/globals";
import __moduleDefault39 from "../../../src/config/health/port.mjs";
const getHealthPort = __moduleDefault39;

describe("health port configuration", () => {
  test.each([
    [{ HEALTH_PORT: "3041" }, 3041],
    [{ HEALTH_PORT: "0" }, 0],
    [{}, 3040],
    [{ HEALTH_PORT: "" }, 3040],
    [{ HEALTH_PORT: "invalid" }, 3040],
    [{ HEALTH_PORT: "3040abc" }, 3040],
    [{ HEALTH_PORT: "65536" }, 3040],
  ])("resolves %o to port %i", (environment, expected) => {
    expect(getHealthPort(environment)).toBe(expected);
  });
});
