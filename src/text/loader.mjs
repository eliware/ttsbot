import createReplacementLoadFallback from "./load-fallback.mjs";
import __moduleDefault80 from "./cache.mjs";
const createCachedLoader = __moduleDefault80;
import createRuleFallback from "./rule/fallback.mjs";

function createReplacementLoader({
  readReplacements,
  loadReplacementRules = createReplacementLoadFallback({ readReplacements }),
} = {}) {
  const loadCachedRules = createCachedLoader(loadReplacementRules);
  return createRuleFallback(loadCachedRules);
}

export default createReplacementLoader;
