import { expect, test } from "@jest/globals";
import createHealthServer from "../src/healthServer.mjs";

test("exposes readiness controls through the public health server", async () => {
  const health = createHealthServer();
  expect(health.server.listeners("request")).toHaveLength(1);
  expect(health.setReady).toEqual(expect.any(Function));
  expect(health.start).toEqual(expect.any(Function));
  expect(health.stop).toEqual(expect.any(Function));
  await expect(health.stop()).resolves.toBeUndefined();
});
