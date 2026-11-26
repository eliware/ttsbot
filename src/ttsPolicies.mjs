function isRetryableOpenAIError(error) {
  return error?.status === 429 || error?.status >= 500;
}

function openAIRetryDelay(attempt) {
  return 250 * 2 ** (attempt - 1);
}

Object.assign(isRetryableOpenAIError, { openAIRetryDelay });
export default isRetryableOpenAIError;
