import __moduleDefault79 from "./fallback.mjs";
const createReplacementLoadFallback = __moduleDefault79.createReplacementLoadFallback;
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
