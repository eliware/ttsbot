import { expect, jest, test } from "@jest/globals";
import cleanupResponseBody from "../../../../src/audio/response/cleanup/cleanup.mjs";

test("destroys a response body when available", () => {
  const responseBody = { destroy: jest.fn() };
  cleanupResponseBody(responseBody);
  expect(responseBody.destroy).toHaveBeenCalledTimes(1);
});

test("handles canceled response bodies and rejected cancellation promises", async () => {
  const responseBody = { cancel: jest.fn(() => Promise.reject(new Error("cancel failed"))) };
  expect(() => cleanupResponseBody(responseBody)).not.toThrow();
  await Promise.resolve();
  expect(responseBody.cancel).toHaveBeenCalledTimes(1);
});
