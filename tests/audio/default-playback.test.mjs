import { expect, test } from "@jest/globals";
import __moduleDefault12 from "../../src/audio/default-playback.mjs";
const playText = __moduleDefault12;

test("exports the default playback function", () => {
  expect(typeof playText).toBe("function");
});
