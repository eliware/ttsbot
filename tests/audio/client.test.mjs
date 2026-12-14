import { expect, jest, test } from "@jest/globals";
import OpenAI from "openai";
import __moduleDefault11 from "../../src/audio/client.mjs";
const createOpenAIClient = __moduleDefault11;

test("creates and caches the OpenAI client on first use", () => {
  const client = {};
  const createClient = jest.fn(() => client);
  const getClient = createOpenAIClient({ createClient, getApiKey: () => "key" });
  expect(getClient()).toBe(client);
  expect(getClient()).toBe(client);
  expect(createClient).toHaveBeenCalledTimes(1);
  expect(createClient).toHaveBeenCalledWith({ apiKey: "key", maxRetries: 0 });
});

test("uses the default API key provider", () => {
  const createClient = jest.fn(() => ({}));
  const getClient = createOpenAIClient({ createClient });
  expect(getClient()).toEqual({});
  expect(createClient).toHaveBeenCalledWith({
    apiKey: process.env.OPENAI_API_KEY,
    maxRetries: 0,
  });
});

test("creates the official SDK client by default", () => {
  const getClient = createOpenAIClient({ getApiKey: () => "key" });
  const client = getClient();

  expect(client).toBeInstanceOf(OpenAI);
  expect(client.maxRetries).toBe(0);
  expect(getClient()).toBe(client);
});

test("accepts omitted client options", () => {
  expect(typeof createOpenAIClient()).toBe("function");
});
