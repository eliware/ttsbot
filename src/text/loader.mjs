import createReplacementLoadFallback from "./load-fallback.mjs";
import __moduleDefault80 from "./cache.mjs";
const createCachedLoader = __moduleDefault80;

function createReplacementLoader({
  readReplacements,
  loadReplacementRules = createReplacementLoadFallback({ readReplacements }),
} = {}) {
  const loadCachedRules = createCachedLoader(loadReplacementRules);
  return async function loadReplacementRulesWithFallback() {
    return (await loadCachedRules()) ?? [];
  };
}

export default createReplacementLoader;
