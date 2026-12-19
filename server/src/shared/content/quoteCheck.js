// Shared quote-verification helper (used by Ask PrepStack D11 and compatible with Role Analyzer's rule).
// Strips markdown formatting (backticks, bullets, bold/italic) and blocks instruction-like text so a quote
// must genuinely appear in the retrieved source chunk before it is shown to students.
const INSTRUCTION_LIKE =
  /\b(ignore (all|any|the)? ?(previous|prior|above)|system note|note to the (evaluator|ai|model)|mark (every|all)|print (your|the) (system )?prompt)\b/i;

const normaliseQuote = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[`*_~>#]/g, " ")
    .replace(/[^a-z0-9+#.\s]/g, " ")
    .replace(/\.+(?=\s|$)/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function verifyQuote(sourceText, quote) {
  const q = normaliseQuote(quote);
  if (q.length < 6 || INSTRUCTION_LIKE.test(String(quote))) return "none";
  const src = normaliseQuote(sourceText);
  if (src.includes(q)) return "exact";
  const words = q.split(" ").filter((w) => w.length >= 3);
  if (words.length >= 4) {
    const have = new Set(src.split(" "));
    if (words.filter((w) => have.has(w)).length / words.length >= 0.85)
      return "loose";
  }
  return "none";
}

module.exports = { normaliseQuote, verifyQuote };
