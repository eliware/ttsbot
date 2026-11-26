import createReplacementRuleLoader from "./rule/loader.mjs";

function createReplacementLoadFallback({
  readReplacements,
  loadRules = createReplacementRuleLoader({ readReplacements }),
} = {}) {
  return async function loadReplacementRules() {
    try {
      return await loadRules();
    } catch {
      return undefined;
    }
  };
}

export default createReplacementLoadFallback;
