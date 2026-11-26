import { expect, jest, test } from "@jest/globals";
import setupProcess from "../../src/startup/process-setup.mjs";

test("configures logging and registers warning and error handlers", () => {
  const logger = { level: "info", levels: { debug: 1 } };
  const registerWarning = jest.fn();
  const registerErrorHandlers = jest.fn();
  setupProcess({
    logger,
    env: { LOG_LEVEL: "debug" },
    registerWarning,
    registerErrorHandlers,
  });
  expect(logger.level).toBe("debug");
  expect(registerWarning).toHaveBeenCalledWith({ log: logger });
  expect(registerErrorHandlers).toHaveBeenCalledWith({
    events: ["uncaughtException", "unhandledRejection"],
    log: logger,
  });
});
