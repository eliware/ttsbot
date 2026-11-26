import configureLogLevel from "../config/log-level.mjs";

function setupProcess({ logger, env, registerWarning, registerErrorHandlers }) {
  configureLogLevel(logger, env.LOG_LEVEL);
  registerWarning({ log: logger });
  registerErrorHandlers({ events: ["uncaughtException", "unhandledRejection"], log: logger });
}

export default setupProcess;
