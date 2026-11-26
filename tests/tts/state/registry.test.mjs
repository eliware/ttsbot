import { expect, test } from "@jest/globals";
import getGuildStateRegistry from "../../../src/tts/state/registry.mjs";

test("stores and lists guild state entries", () => {
  const guildId = `state-registry-${process.pid}`;
  const registry = getGuildStateRegistry();
  registry.set(guildId, {});
  expect(getGuildStateRegistry.getGuildStateIds()).toContain(guildId);
  registry.delete(guildId);
});
