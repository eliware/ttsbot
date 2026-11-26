import createReplacementRuleLoader from "./rule/loader.mjs";
import __moduleDefault80 from "./cache.mjs";
const createCachedLoader = __moduleDefault80;
import createRuleFallback from "./rule/fallback.mjs";

function createReplacementLoader({
  readReplacements,
  loadReplacementRules = createReplacementRuleLoader({ readReplacements }),
} = {}) {
  const loadCachedRules = createCachedLoader(loadReplacementRules);
  return createRuleFallback(loadCachedRules);
}

export default createReplacementLoader;
