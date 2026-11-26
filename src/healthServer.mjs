import __moduleDefault63 from "./health/routes.mjs";
const createHealthRequestHandler = __moduleDefault63;
import __moduleDefault64 from "./health/readiness.mjs";
const createHealthReadiness = __moduleDefault64;
import __moduleDefault65 from "./health/server/lifecycle.mjs";
const createHealthServerLifecycle = __moduleDefault65;
import __moduleDefault66 from "./health/server/factory.mjs";
const createHealthHttpServer = __moduleDefault66;

function createHealthServer({ port = 3040, host = "127.0.0.1" } = {}) {
  const readiness = createHealthReadiness();
  const server = createHealthHttpServer(createHealthRequestHandler(readiness.getReady));
  const lifecycle = createHealthServerLifecycle(server, { port, host });
  return {
    server,
    setReady: readiness.setReady,
    start: lifecycle.start,
    stop: lifecycle.stop,
  };
}

export default createHealthServer;
