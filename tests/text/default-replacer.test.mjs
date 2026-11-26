import { expect, test } from "@jest/globals";
import __moduleDefault71 from "../../src/text/default-replacer.mjs";
const replaceText = __moduleDefault71;

test("uses the configured replacement file", async () => {
  await expect(replaceText("brb")).resolves.toBe("be right back");
});

test("keeps common self-harm abbreviations unchanged", async () => {
  await expect(replaceText("kys! kms.")).resolves.toBe("kys! kms.");
});

test("keeps voice names unchanged", async () => {
  await expect(replaceText("ash")).resolves.toBe("ash");
});
