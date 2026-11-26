function parseReplacementRules(contents) {
  return JSON.parse(contents || "[]");
}

export default parseReplacementRules;
