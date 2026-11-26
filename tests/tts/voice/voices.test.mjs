import { expect, test } from "@jest/globals";
import voices from "../../../src/tts/voice/voices.mjs";

test("provides the supported voice names", () => {
  expect(voices).toEqual([
    "alloy",
    "ash",
    "coral",
    "echo",
    "fable",
    "nova",
    "onyx",
    "sage",
    "shimmer",
  ]);
});
