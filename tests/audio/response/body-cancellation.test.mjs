import { expect, jest, test } from "@jest/globals";
import cancelResponseBody from "../../../src/audio/response/body-cancellation.mjs";

test("destroys a response body when available", () => {
  const responseBody = { destroy: jest.fn() };
  cancelResponseBody(responseBody);
  expect(responseBody.destroy).toHaveBeenCalledTimes(1);
});

test("handles canceled response bodies and rejected cancellation promises", async () => {
  const responseBody = { cancel: jest.fn(() => Promise.reject(new Error("cancel failed"))) };
  expect(() => cancelResponseBody(responseBody)).not.toThrow();
  await Promise.resolve();
  expect(responseBody.cancel).toHaveBeenCalledTimes(1);
});
