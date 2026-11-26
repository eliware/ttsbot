import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault49 from "../../../src/discord/interaction-log/logger.mjs";
const createInteractionLogger = __moduleDefault49;

describe("interaction logger", () => {
  test("provides one handler for each interaction log event", () => {
    const log = { debug: jest.fn(), warn: jest.fn() };
    const logger = createInteractionLogger(log);
    expect(Object.keys(logger).sort()).toEqual(["completed", "ignored", "received", "unknown"]);
    expect(Object.values(logger).every((handler) => typeof handler === "function")).toBe(true);
  });
});
