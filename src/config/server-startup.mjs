import __moduleDefault45 from "../healthServer.mjs";
const createHealthServer = __moduleDefault45;
import __moduleDefault46 from "./health/host.mjs";
const getHealthHost = __moduleDefault46;
import __moduleDefault47 from "./health/listening-port.mjs";
const getListeningHealthPort = __moduleDefault47;
import { log as defaultLog } from "@eliware/common";

async function startConfiguredHealthServer(
  port,
  createServer = createHealthServer,
  host = getHealthHost(),
  log = defaultLog,
) {
  const health = createServer({ port, host });
  await health.start();
  log.info("Health server listening", { host, port: getListeningHealthPort(health.server, port) });
  return health;
}

export default startConfiguredHealthServer;
