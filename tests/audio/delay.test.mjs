import { describe, expect, test } from "@jest/globals";
import __moduleDefault13 from "../../src/audio/delay.mjs";
const sleep = __moduleDefault13;

describe("audio delay", () => {
  test("resolves after the requested delay", async () => {
    await expect(sleep(0)).resolves.toBeUndefined();
  });
});
