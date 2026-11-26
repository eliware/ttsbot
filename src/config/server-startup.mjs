import __moduleDefault45 from "../healthServer.mjs";
const createHealthServer = __moduleDefault45;
import __moduleDefault46 from "./health/host.mjs";
const getHealthHost = __moduleDefault46;
import logHealthServerListening from "./health/startup-log.mjs";
import { log as defaultLog } from "@eliware/common";

async function startConfiguredHealthServer(
  port,
  createServer = createHealthServer,
  host = getHealthHost(),
  log = defaultLog,
) {
  const health = createServer({ port, host });
  await health.start();
  logHealthServerListening({ server: health.server, host, fallbackPort: port, log });
  return health;
}

export default startConfiguredHealthServer;
