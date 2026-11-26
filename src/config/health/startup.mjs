import { log as defaultLog } from "@eliware/common";
import __moduleDefault40 from "./port.mjs";
const getHealthPort = __moduleDefault40;
import __moduleDefault41 from "./host.mjs";
const getHealthHost = __moduleDefault41;
import __moduleDefault44 from "../server-startup.mjs";
const startConfiguredHealthServer = __moduleDefault44;

async function startHealthServer({ log = defaultLog } = {}) {
  const port = getHealthPort();
  const host = getHealthHost();
  return startConfiguredHealthServer(port, undefined, host, log);
}

export default startHealthServer;
