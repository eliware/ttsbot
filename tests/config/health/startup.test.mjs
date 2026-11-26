import { expect, test } from "@jest/globals";
import __moduleDefault41 from "../../../src/config/health/startup.mjs";
const startHealthServer = __moduleDefault41;

test("exports the configured health server startup function", () => {
  expect(typeof startHealthServer).toBe("function");
});
