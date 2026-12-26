// The owner approved guide publication. The same source policy applies in every
// environment; account permissions, quotas and grounding checks remain separate.
function visibleSources({ ask = false } = {}) {
  const types = ask ? ["notes"] : ["notes", "roadmap", "behavioral"];
  types.push("dsa-guide");
  return types.length === 1 ? types[0] : { $in: types };
}
module.exports = { visibleSources };
