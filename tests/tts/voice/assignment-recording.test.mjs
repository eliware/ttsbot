import { expect, test } from "@jest/globals";
import recordVoiceAssignment from "../../../src/tts/voice/assignment-recording.mjs";

test("initializes and records voice assignments without duplicating users", () => {
  const state = {};
  recordVoiceAssignment(state, "user", "coral");
  recordVoiceAssignment(state, "user", "nova");
  expect(state.assignedUserOrder).toEqual(["user"]);
  expect(state.assignedVoices).toEqual({ user: "nova" });
});
