import { log } from "@eliware/common";
import applyReplacements from "./applicator.mjs";
import normalizeReplacementInput from "./normalizer.mjs";
import preserveTextOnReplacementFailure from "./fallback.mjs";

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
