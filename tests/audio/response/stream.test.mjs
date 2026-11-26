import { expect, test } from "@jest/globals";
import createResponseStream from "../../../src/audio/response/stream.mjs";

test("converts Web streams into Node streams", () => {
  const webStream = new ReadableStream({
    start(controller) {
      controller.close();
    },
  });
  expect(typeof createResponseStream(webStream).pipe).toBe("function");
});

test("rejects bodies that cannot be streamed", () => {
  expect(createResponseStream({})).toBeNull();
});
