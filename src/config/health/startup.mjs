import { log as defaultLog } from "@eliware/common";
import __moduleDefault40 from "./port.mjs";
const getHealthPort = __moduleDefault40;
import __moduleDefault41 from "./host.mjs";
const getHealthHost = __moduleDefault41;
import __moduleDefault42 from "./listening-port.mjs";
const getListeningHealthPort = __moduleDefault42;
import __moduleDefault43 from "./startup-log.mjs";
const logHealthServerListening = __moduleDefault43;
import __moduleDefault44 from "../server-startup.mjs";
const startConfiguredHealthServer = __moduleDefault44;

async function startHealthServer({ log = defaultLog } = {}) {
  const port = getHealthPort();
  const host = getHealthHost();
  const health = await startConfiguredHealthServer(port, undefined, host);
  const listeningPort = getListeningHealthPort(health.server, port);
  logHealthServerListening({ log, host, port: listeningPort });
  return health;
}

export default startHealthServer;
