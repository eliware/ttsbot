import createReplacementRuleLoader from "./rule/loader.mjs";
import __moduleDefault80 from "./cache.mjs";
const createCachedLoader = __moduleDefault80;

function createReplacementLoader({
  readReplacements,
  loadReplacementRules = createReplacementRuleLoader({ readReplacements }),
} = {}) {
  return createCachedLoader(loadReplacementRules);
}

export default createReplacementLoader;
