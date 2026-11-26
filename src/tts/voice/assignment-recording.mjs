import ensureAssignmentState from "../assignment-state.mjs";

function recordVoiceAssignment(state, userId, voice) {
  ensureAssignmentState(state);
  if (!state.assignedUserOrder.includes(userId)) state.assignedUserOrder.push(userId);
  state.assignedVoices[userId] = voice;
}

export default recordVoiceAssignment;
