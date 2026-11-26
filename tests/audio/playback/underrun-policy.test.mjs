import { expect, test } from "@jest/globals";
import shouldLogBufferUnderrun from "../../../src/audio/playback/underrun-policy.mjs";

test("logs underruns only after playback starts", () => {
  expect(shouldLogBufferUnderrun(false)).toBe(false);
  expect(shouldLogBufferUnderrun(undefined)).toBe(false);
  expect(shouldLogBufferUnderrun(true)).toBe(true);
});
