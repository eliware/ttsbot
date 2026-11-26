import { log } from "@eliware/common";
import __moduleDefault81 from "./applicator.mjs";
const applyReplacements = __moduleDefault81.applyReplacements;
const normalizeReplacementInput = __moduleDefault81;
import __moduleDefault82 from "./fallback.mjs";
const preserveTextOnReplacementFailure = __moduleDefault82;

function createTextReplacer({ loadReplacements, logger = log }) {
  return async function replaceText(text) {
    const inputText = normalizeReplacementInput(text);
    return preserveTextOnReplacementFailure(
      inputText,
      async () => applyReplacements(inputText, await loadReplacements()),
      logger,
    );
  };
}

export default createTextReplacer;
