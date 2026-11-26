function createSpeechRequestState({
  state,
  inputText,
  voice,
  receivedAt,
  guildId,
  userId,
  log,
  now,
}) {
  const controller = new AbortController();
  const current = { controller };
  state.current = current;
  const metrics = { receivedAt, requestStartedAt: now() };
  log.debug("OpenAI TTS request", {
    guildId,
    userId,
    voice,
    inputLength: inputText.length,
    model: "tts-1",
    responseFormat: "pcm",
  });
  return {
    current,
    metrics,
    signal: controller.signal,
    clear() {
      if (state.current === current) state.current = null;
    },
  };
}

export default createSpeechRequestState;
