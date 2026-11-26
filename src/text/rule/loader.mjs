import __moduleDefault83 from "../compiler.mjs";
const compileReplacements = __moduleDefault83;
import __moduleDefault84 from "../file-reader.mjs";
const createReplacementFileReader = __moduleDefault84;
import parseReplacementRules from "./parser.mjs";

function createReplacementRuleLoader({ readReplacements = createReplacementFileReader() } = {}) {
  return async function loadReplacementRules() {
    return compileReplacements(parseReplacementRules(await readReplacements()));
  };
}

export default createReplacementRuleLoader;
