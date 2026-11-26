import __moduleDefault47 from "./listening-port.mjs";
const getListeningHealthPort = __moduleDefault47;

function logHealthServerListening({ server, host, fallbackPort, log }) {
  log.info("Health server listening", {
    host,
    port: getListeningHealthPort(server, fallbackPort),
  });
}

export default logHealthServerListening;
