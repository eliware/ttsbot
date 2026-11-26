function logHealthServerListening({ log, host, port }) {
  log.info("Health server listening", { host, port });
}

export default logHealthServerListening;
