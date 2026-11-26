import { describe, expect, jest, test } from "@jest/globals";
import createRuleFallback from "../../../src/text/rule/fallback.mjs";

describe("rule fallback", () => {
  test("returns loaded rules", async () => {
    const loadRules = jest.fn(async () => [{ search: "a", replace: "b" }]);
    await expect(createRuleFallback(loadRules)()).resolves.toEqual([{ search: "a", replace: "b" }]);
    expect(loadRules).toHaveBeenCalledTimes(1);
  });

  test("uses an empty list when loading returns no rules", async () => {
    await expect(createRuleFallback(async () => undefined)()).resolves.toEqual([]);
  });
});
