import { log as defaultLog } from "@eliware/common";
import __moduleDefault78 from "./rule-loader.mjs";
const createReplacementRuleLoader = __moduleDefault78;

async function preserveTextOnReplacementFailure(inputText, operation, logger = defaultLog) {
  try {
    return await operation();
  } catch (error) {
    logger.error("Replacements error", error);
    return inputText;
  }
}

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

Object.assign(preserveTextOnReplacementFailure, { createReplacementLoadFallback });
export default preserveTextOnReplacementFailure;
