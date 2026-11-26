import { expect, test } from "@jest/globals";
import selectVoiceCandidate from "../../../src/tts/voice/candidate-selection.mjs";

test("selects a candidate using the supplied random value", () => {
  expect(selectVoiceCandidate(["a", "b", "c"], () => 0.99)).toBe("c");
});

test("uses the default random source", () => {
  expect(selectVoiceCandidate(["only"])).toBe("only");
});

test("bounds a random index at both ends", () => {
  expect(selectVoiceCandidate(["a", "b"], () => 1)).toBe("b");
  expect(selectVoiceCandidate(["a", "b"], () => -1)).toBe("a");
});
