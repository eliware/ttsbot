import { describe, expect, test } from "@jest/globals";
import __moduleDefault90 from "../../../src/tts/voice/policy.mjs";
const selectLeastUsedVoice = __moduleDefault90;

describe("voice allocation policy", () => {
  test("selects a least-used voice", () => {
    expect(
      selectLeastUsedVoice({
        voices: ["a", "b", "c"],
        assignments: { first: "a" },
        random: () => 0,
      }),
    ).toBe("b");
  });

  test("chooses among tied least-used voices using the supplied random value", () => {
    expect(
      selectLeastUsedVoice({
        voices: ["a", "b", "c"],
        assignments: { first: "a" },
        random: () => 0.99,
      }),
    ).toBe("c");
  });

  test("rejects an empty voice list", () => {
    expect(() => selectLeastUsedVoice({ voices: [], assignments: {} })).toThrow(
      "At least one voice is required",
    );
  });

  test("ignores stale assignments and bounds a random value of one", () => {
    expect(
      selectLeastUsedVoice({
        voices: ["a", "b"],
        assignments: { stale: "removed", first: "a" },
        random: () => 1,
      }),
    ).toBe("b");
  });
});
