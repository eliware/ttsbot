import applyReplacements from "./applicator.mjs";
import normalizeReplacementInput from "./normalizer.mjs";

function createTextReplacer({ loadReplacements }) {
  return async function replaceText(text) {
    const inputText = normalizeReplacementInput(text);
    return applyReplacements(inputText, await loadReplacements());
  };
}

export default createTextReplacer;
