import { createServer } from "node:http";

function createHealthHttpServer(handler) {
  return createServer(handler);
}

export default createHealthHttpServer;
