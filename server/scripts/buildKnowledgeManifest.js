const fs = require('node:fs');
const path = require('node:path');
const { CHUNKER_VERSION, buildChunks } = require('../src/modules/knowledge/chunker');

const MANIFEST_PATH = path.join(__dirname, '..', 'src', 'modules', 'knowledge', 'knowledge-manifest.json');

function generateManifest() {
  const chunks = buildChunks();
  return {
    chunkerVersion: CHUNKER_VERSION,
    totalChunks: chunks.length,
    chunkIds: chunks.map((c) => c.chunkId).sort(),
  };
}

if (require.main === module) {
  const manifest = generateManifest();
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${manifest.totalChunks} chunk IDs to ${path.relative(process.cwd(), MANIFEST_PATH)}.`);
}

module.exports = { MANIFEST_PATH, generateManifest };
