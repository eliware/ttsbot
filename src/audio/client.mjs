import OpenAI from "openai";

function createOpenAIClient({
  createClient = (options) => new OpenAI(options),
  getApiKey = () => process.env.OPENAI_API_KEY,
} = {}) {
  let client;
  return function getOpenAIClient() {
    if (!client) client = createClient({ apiKey: getApiKey(), maxRetries: 0 });
    return client;
  };
}

export default createOpenAIClient;
