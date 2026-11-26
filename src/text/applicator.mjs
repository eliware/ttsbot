function normalizeReplacementInput(text) {
  return String(text);
}

function applyReplacements(text, replacements) {
  return replacements.reduce(
    (result, item) => result.replace(item.regex, item.replace),
    normalizeReplacementInput(text),
  );
}

Object.assign(normalizeReplacementInput, { applyReplacements });
export default normalizeReplacementInput;
