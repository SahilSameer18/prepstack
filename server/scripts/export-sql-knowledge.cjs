// Export public teaching prose only. Exercise prompts, hints and answers stay out.
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const modulesPath = path.join(root, "client/src/data/sql/modules");
const teachingPath = path.join(
  root,
  "server/src/shared/content/sqlTeaching.json",
);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function buildSqlTeaching(modules = []) {
  const units = [];
  const identities = new Set();
  const add = (module, suffix, title, values) => {
    if (
      !slugPattern.test(module.slug) ||
      module.id !== `sql-module-${module.slug}` ||
      !slugPattern.test(suffix)
    ) {
      throw new Error("Invalid public SQL identity");
    }
    const paragraphs = values.filter(
      (value) => typeof value === "string" && value.trim(),
    );
    if (!paragraphs.length) return;
    const id = `${module.id}:${suffix}`;
    if (identities.has(id))
      throw new Error(`Duplicate SQL teaching identity: ${id}`);
    identities.add(id);
    const text = [`SQL: ${module.title} > ${title}`, ...paragraphs].join(
      "\n\n",
    );
    if (id.length > 95 || text.length > 5000)
      throw new Error(`SQL teaching unit too large: ${id}`);
    units.push({
      id,
      title: `${module.title}: ${title}`,
      url: `/sql/learn/${module.slug}${suffix === "intro" ? "" : `#${suffix}`}`,
      text,
    });
  };
  for (const module of modules) {
    add(module, "intro", "Learning goal", [module.goal]);
    for (const section of module.sections || []) {
      add(module, section.id, section.title, section.paragraphs || []);
    }
  }
  return {
    schemaVersion: 1,
    units: units.sort((a, b) => a.id.localeCompare(b.id, "en")),
  };
}

function buildSqlKnowledge() {
  const modules = fs
    .readdirSync(modulesPath)
    .filter((file) => file.endsWith(".json"))
    .map((file) =>
      JSON.parse(fs.readFileSync(path.join(modulesPath, file), "utf8")),
    );
  return buildSqlTeaching(modules);
}

if (require.main === module) {
  const teaching = buildSqlKnowledge();
  fs.writeFileSync(teachingPath, `${JSON.stringify(teaching, null, 2)}\n`);
  console.log(
    `Exported ${teaching.units.length} public SQL explanations. No ingestion or embeddings.`,
  );
}

module.exports = { buildSqlTeaching, buildSqlKnowledge, teachingPath };
