import { expect, jest, test } from "@jest/globals";
import runPlayback from "../../../src/audio/playback/run.mjs";

test("cleans the request when pipeline construction fails", async () => {
  const error = new Error("pipeline failed");
  const current = { controller: { abort: jest.fn() } };
  const responseBody = { destroy: jest.fn() };
  const state = { current };
  await expect(
    runPlayback({
      buildPipeline: () => {
        throw error;
      },
      source: {},
      response: { body: responseBody },
      current,
      state,
    }),
  ).rejects.toBe(error);
  expect(current.controller.abort).toHaveBeenCalledTimes(1);
  expect(responseBody.destroy).toHaveBeenCalledTimes(1);
  expect(state.current).toBeNull();
});
