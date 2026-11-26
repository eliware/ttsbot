import { expect, test } from "@jest/globals";
import __moduleDefault71 from "../../src/text/default-replacer.mjs";
const replaceText = __moduleDefault71;

test("uses the configured replacement file", async () => {
  await expect(replaceText("brb")).resolves.toBe("be right back");
});
