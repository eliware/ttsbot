import { expect, test } from "@jest/globals";
import __moduleDefault31 from "../../../src/audio/stream/converter.mjs";
const toNodeReadable = __moduleDefault31;

test("preserves an absent response body", () => {
  expect(toNodeReadable(null)).toBeNull();
});
