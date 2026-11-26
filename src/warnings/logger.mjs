import __moduleDefault102 from "./filter.mjs";
const isIgnoredNodeWarning = __moduleDefault102;
import __moduleDefault103 from "./formatter.mjs";
const formatNodeWarning = __moduleDefault103;

function logNodeWarning(warning, log) {
  if (isIgnoredNodeWarning(warning)) return;
  log.warn(formatNodeWarning(warning));
}

export default logNodeWarning;
