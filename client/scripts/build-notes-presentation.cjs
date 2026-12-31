// Display metadata only. The published API text remains the content authority.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const contentRoot = path.join(root, 'server/src/modules/notes/content');
const placement = require('../src/data/notesDiagramPlacement.json');
const { parseSection } = require(path.join(contentRoot, 'markdownSections'));

function signature(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16);
}

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(file) : entry.name.endsWith('.md') && !entry.name.startsWith('_') ? [file] : [];
  });
}

const output = {};
let diagrams = 0;
let fields = 0;
for (const file of markdownFiles(contentRoot)) {
  const raw = fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
  const section = parseSection(raw, file);
  const entry = { fields: {} };
  // Read the authored fences, never infer a language from Java/SQL-looking prose.
  const fenced = [...raw.matchAll(/^```([^\n]*)\n([\s\S]*?)^```\s*$/gm)]
    .map(match => ({ language: match[1].trim(), text: match[2].trimEnd() }));
  for (const topic of section.topics) {
    for (const field of ['definition', 'why', 'example', 'failure']) {
      const text = topic[field];
      const spans = [];
      for (const fence of fenced) {
        let at = text.indexOf(fence.text);
        while (at >= 0) {
          spans.push({ kind: 'code', start: at, end: at + fence.text.length, language: fence.language });
          at = text.indexOf(fence.text, at + fence.text.length);
        }
      }
      // Markdown tables are explicit syntax; keep only tables outside code fences.
      for (const table of text.matchAll(/^\|[^\n]+\|\n\|[\s:|\-]+\|\n(?:\|[^\n]+\|(?:\n|$))+/gm)) {
        if (!spans.some(span => table.index >= span.start && table.index < span.end)) {
          spans.push({ kind: 'table', start: table.index, end: table.index + table[0].trimEnd().length });
        }
      }
      // These literal author markers request an attempt, then an explicit check.
      const practice = text.indexOf('Practice ladder — try before checking.');
      const check = practice < 0 ? -1 : text.indexOf('\nCheck:', practice);
      if (check >= 0) spans.push({ kind: 'answer', start: check, end: text.length });
      const unique = [...new Map(spans.map(span => [`${span.start}:${span.end}`, span])).values()]
        .sort((a, b) => a.start - b.start || b.end - a.end)
        .filter((span, i, all) => !all.slice(0, i).some(parent => span.start >= parent.start && span.end <= parent.end));
      if (unique.length) {
        entry.fields[topic.name] ||= {};
        entry.fields[topic.name][field] = { signature: signature(text), spans: unique };
        fields++;
      }
    }
  }
  entry.diagrams = placement[section.id] || {};
  for (const diagram of section.diagrams || []) {
    const topicName = entry.diagrams[diagram.caption];
    if (!section.topics.some(topic => topic.name === topicName)) throw new Error(`Unbound diagram in ${section.id}: ${diagram.caption}`);
    diagrams++;
  }
  entry.sourceHash = createHash('sha256').update(raw).digest('hex');
  output[section.id] = entry;
}
fs.writeFileSync(path.join(root, 'client/src/data/notesPresentation.json'), JSON.stringify(output, null, 2) + '\n');
console.log(`Notes display metadata: ${Object.keys(output).length} sections, ${diagrams} explicit diagram associations, ${fields} structured fields.`);
