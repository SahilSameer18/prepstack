// An explicit local opt-in is required. Production always rejects draft guides,
// including stale rows accidentally left in a development collection.
const dsaPreviewEnabled = () =>
  ["development", "test"].includes(process.env.NODE_ENV) &&
  process.env.DSA_THINKING_PREVIEW === "true";
function visibleSources({ ask = false } = {}) {
  const types = ask ? ["notes"] : ["notes", "roadmap", "behavioral"];
  if (dsaPreviewEnabled()) types.push("dsa-guide");
  return types.length === 1 ? types[0] : { $in: types };
}
module.exports = { dsaPreviewEnabled, visibleSources };
