function createRuleFallback(loadRules) {
  return async function loadRulesOrEmptyList() {
    return (await loadRules()) ?? [];
  };
}

export default createRuleFallback;
