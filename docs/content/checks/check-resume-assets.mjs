// Read-only asset/content checks. Run from the repository root after generation.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { PDFParse } from '../../../server/node_modules/pdf-parse/dist/pdf-parse/esm/index.js';

const examples = JSON.parse(await readFile('client/src/data/resume/examples.json', 'utf8'));
const templates = JSON.parse(await readFile('client/src/data/resume/templateContent.json', 'utf8'));
const folder = 'client/public/resume-templates';
const normalise = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const results = [];

for (const example of examples) {
  const filename = `example-${example.id}.pdf`;
  const parser = new PDFParse({ data: await readFile(`${folder}/${filename}`) });
  try {
    const result = await parser.getText();
    assert.equal(result.total, 1, `${filename}: expected one page`);
    const text = normalise(result.text);
    assert.ok(text.includes(normalise(example.name)));
    let lastHeading = -1;
    for (const section of example.sections) {
      const heading = text.indexOf(normalise(section.title), lastHeading + 1);
      assert.ok(heading > lastHeading, `${filename}: section order ${section.title}`);
      lastHeading = heading;
      for (const line of section.lines) assert.ok(text.includes(normalise(line)), `${filename}: missing/reordered text: ${line}`);
    }
    assert.ok(text.includes('fictionalexample'));
    results.push({ filename, pages: result.total, allAuthoredLinesExtracted: true, sectionOrder: true });
    for (const [family, template] of Object.entries(templates)) {
      if (template.example === example.id) assert.deepEqual(await readFile(`${folder}/prepstack-${family}.pdf`), await readFile(`${folder}/${filename}`));
    }
  } finally {
    await parser.destroy();
  }
}

const hashes = {};
for (const filename of (await readdir(folder)).sort()) {
  const buffer = await readFile(`${folder}/${filename}`);
  hashes[filename] = createHash('sha256').update(buffer).digest('hex');
}
const report = { scope: 'Original fictional examples and static downloads; not an ATS or hiring benchmark', pdfs: results, assetHashes: hashes };
await writeFile('docs/content/checks/resume-assets-output.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ pdfs: results.length, assets: Object.keys(hashes).length, fullTextAndOrder: 'passed' }));
