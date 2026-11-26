import { Server } from "node:http";
import { expect, test } from "@jest/globals";
import __moduleDefault64 from "../../../src/health/server/factory.mjs";
const createHealthHttpServer = __moduleDefault64;

test("creates an HTTP server with the supplied handler", () => {
  const handler = () => {};
  const server = createHealthHttpServer(handler);
  expect(server).toBeInstanceOf(Server);
  expect(server.listeners("request")).toContain(handler);
});
