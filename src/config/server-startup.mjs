import __moduleDefault45 from "../healthServer.mjs";
const createHealthServer = __moduleDefault45;
import __moduleDefault46 from "./health/host.mjs";
const getHealthHost = __moduleDefault46;

async function startConfiguredHealthServer(
  port,
  createServer = createHealthServer,
  host = getHealthHost(),
) {
  const health = createServer({ port, host });
  await health.start();
  return health;
}

export default startConfiguredHealthServer;
