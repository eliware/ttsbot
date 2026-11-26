function isRetryableOpenAIError(error) {
  return error?.status === 429 || error?.status >= 500;
}

function openAIRetryDelay(attempt) {
  return 250 * 2 ** (attempt - 1);
}

function shouldLogBufferUnderrun(playbackStarted) {
  return playbackStarted === true;
}

Object.assign(isRetryableOpenAIError, { openAIRetryDelay, shouldLogBufferUnderrun });
export default isRetryableOpenAIError;
