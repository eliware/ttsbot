import { expect, jest, test } from "@jest/globals";
import OpenAI from "openai";
import __moduleDefault15 from "../../src/audio/client.mjs";
const createOpenAIClient = __moduleDefault15;
import __moduleDefault16 from "../../src/audio/openai-request.mjs";
const requestSpeechOnce = __moduleDefault16;

test("passes speech API failures to the caller", async () => {
  const error = new Error("request failed");
  const create = jest.fn().mockRejectedValue(error);
  await expect(
    requestSpeechOnce({
      client: { audio: { speech: { create } } },
      input: "hello",
      voice: "coral",
      signal: new AbortController().signal,
    }),
  ).rejects.toBe(error);
  expect(create).toHaveBeenCalledTimes(1);
});

test("sends a cancellable PCM speech stream through the official SDK", async () => {
  let request;
  const fetch = jest.fn(async (url, options) => {
    request = { url, options };
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(new Uint8Array([1, 2, 3]));
        controller.close();
      },
    });
    return new Response(body, { status: 200 });
  });
  const getClient = createOpenAIClient({
    createClient: (options) => new OpenAI({ ...options, fetch }),
    getApiKey: () => "test-key",
  });
  const controller = new AbortController();
  const response = await requestSpeechOnce({
    client: getClient(),
    input: "hello",
    voice: "coral",
    signal: controller.signal,
  });

  expect(request.url).toBe("https://api.openai.com/v1/audio/speech");
  expect(request.options.signal).toBeInstanceOf(AbortSignal);
  expect(request.options.signal.aborted).toBe(false);
  controller.abort();
  expect(request.options.signal.aborted).toBe(true);
  expect(JSON.parse(request.options.body)).toEqual({
    model: "tts-1",
    input: "hello",
    voice: "coral",
    response_format: "pcm",
    stream_format: "audio",
  });
  const chunk = await response.body.getReader().read();
  expect(Array.from(chunk.value)).toEqual([1, 2, 3]);
  expect(chunk.done).toBe(false);
});
