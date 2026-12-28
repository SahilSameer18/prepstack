// Local deterministic export. Never loads .env, connects to MongoDB or embeds.
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const crypto = require("node:crypto");
const root = path.resolve(__dirname, "../..");
const target = path.join(
  root,
  "server/src/shared/content/dsaThinkingPreview.json",
);

async function buildDsaKnowledge() {
  const {
    loadGuides: linear,
  } = require("../../docs/content/checks/dsa-linear-check.cjs");
  const {
    loadGuides: advanced,
  } = require("../../docs/content/checks/dsa-advanced-check.cjs");
  const { assertGuide } = await import(
    pathToFileURL(
      path.join(root, "client/src/pages/dsaThinking/guideValidation.js"),
    ).href
  );
  const catalog = require("../../client/src/data/dsaThinkingCatalog.json");
  return [...(await linear()), ...(await advanced())].flatMap((guide) => {
    assertGuide(
      guide,
      catalog.patterns.find((entry) => entry.id === guide.patternId),
    );
    const version = crypto
      .createHash("sha256")
      .update(JSON.stringify(guide))
      .digest("hex");
    return guide.subpatterns.map((unit) => ({
      id: `${guide.id}:${unit.id}`,
      guideId: guide.id,
      version,
      title: `${guide.title} — ${unit.title}`,
      url: `/dsa/thinking/${guide.patternId}#subpattern-${unit.id}`,
      // Exclude independent prompts, hints and answers so retrieval cannot turn
      // a neutral task into a source-linked solution before comparison.
      text: [
        guide.goal,
        unit.depth === "reference" ? "Optional reference branch." : "",
        guide.scope || "",
        `When: ${unit.when}`,
        `How to think: ${unit.think}`,
        `Why: ${unit.why}`,
        `Failure: ${unit.fails}`,
        `Costs: ${unit.costs}`,
        `Example: ${unit.example.prompt}`,
        ...unit.example.trace.steps.map(
          (step) => `${step.cells.join(" | ")}. ${step.explanation}`,
        ),
        `Sources: ${guide.sources.map((source) => source.url).join(" ")}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
    }));
  });
}
if (require.main === module)
  buildDsaKnowledge()
    .then((rows) => {
      fs.writeFileSync(target, JSON.stringify(rows, null, 2) + "\n");
      console.log(
        `Exported ${rows.length} approved guide units locally; not ingested or embedded.`,
      );
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
module.exports = { buildDsaKnowledge, target };
