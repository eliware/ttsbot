import createReplacementPattern from "./pattern.mjs";

function compileReplacements(entries) {
  return entries.map(({ search, replace }) => {
    return { replace, regex: createReplacementPattern(search) };
  });
}

export default compileReplacements;
