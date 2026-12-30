// The owner approved guide publication. The same source policy applies in every
// environment; account permissions, quotas and grounding checks remain separate.
function visibleSources({ ask = false, subject } = {}) {
  // Career guidance must be explicitly requested. It cannot answer CS questions.
  if (ask && subject === "behavioral") return "behavioral";
  if (ask && subject === "lld") return "lld";
  if (ask && subject === "sql") return "sql";
  if (ask && subject === "backend") return "backend";
  const types = ask ? ["notes"] : ["notes", "roadmap", "behavioral"];
  types.push("dsa-guide");
  if (!ask) types.push("lld");
  if (!ask) types.push("sql");
  if (!ask) types.push("backend");
  return types.length === 1 ? types[0] : { $in: types };
}
module.exports = { visibleSources };
