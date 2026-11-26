import { expect, jest, test } from "@jest/globals";
import replaceClientShutdown from "../../src/application/client-shutdown.mjs";

test("replaces client shutdown and preserves the bound Discord shutdown method", () => {
  const client = {
    name: "client",
    shutdown: jest.fn(function shutdown() {
      return this.name;
    }),
  };
  const shutdownApp = jest.fn();
  const discordShutdown = replaceClientShutdown(client, shutdownApp);

  expect(client.shutdown).toBe(shutdownApp);
  expect(discordShutdown()).toBe("client");
});
