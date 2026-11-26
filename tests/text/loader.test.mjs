import { describe, expect, jest, test } from "@jest/globals";
import __moduleDefault74 from "../../src/text/loader.mjs";
const createReplacementLoader = __moduleDefault74;

describe("replacement loader", () => {
  test("loads replacement rules once and reuses the cache", async () => {
    const readReplacements = jest.fn(async () =>
      JSON.stringify([{ search: "brb", replace: "be right back" }]),
    );
    const loadReplacements = createReplacementLoader({ readReplacements });
    const first = await loadReplacements();
    const second = await loadReplacements();
    expect(second).toBe(first);
    expect(readReplacements).toHaveBeenCalledTimes(1);
  });

  test("composes custom rule loading with a cached result", async () => {
    const loadReplacementRules = jest.fn(async () => [{ search: "a", replace: "b" }]);
    const loadReplacements = createReplacementLoader({ loadReplacementRules });
    await expect(loadReplacements()).resolves.toEqual([{ search: "a", replace: "b" }]);
    await expect(loadReplacements()).resolves.toEqual([{ search: "a", replace: "b" }]);
    expect(loadReplacementRules).toHaveBeenCalledTimes(1);
  });

  test("preserves an absent result from the rule loader", async () => {
    const loadReplacementRules = jest.fn(async () => undefined);
    const loadReplacements = createReplacementLoader({ loadReplacementRules });
    await expect(loadReplacements()).resolves.toBeUndefined();
    expect(loadReplacementRules).toHaveBeenCalledTimes(1);
  });

  test("retries after a temporary replacement-file failure", async () => {
    const readReplacements = jest
      .fn()
      .mockRejectedValueOnce(new Error("temporary read failure"))
      .mockResolvedValue(JSON.stringify([{ search: "brb", replace: "be right back" }]));
    const loadReplacements = createReplacementLoader({ readReplacements });
    await expect(loadReplacements()).rejects.toThrow("temporary read failure");
    await expect(loadReplacements()).resolves.toMatchObject([{ replace: "be right back" }]);
    expect(readReplacements).toHaveBeenCalledTimes(2);
  });
});
