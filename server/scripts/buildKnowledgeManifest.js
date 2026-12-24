const fs = require('node:fs');
const path = require('node:path');
const { CHUNKER_VERSION, buildChunks } = require('../src/modules/knowledge/chunker');

const MANIFEST_PATH = path.join(__dirname, '..', 'src', 'modules', 'knowledge', 'knowledge-manifest.json');
const DSA_PREVIEW_MANIFEST_PATH = path.join(__dirname, '..', 'src', 'modules', 'knowledge', 'dsa-preview-manifest.json');

function generateManifest({ includeDsaThinking = false } = {}) {
  const chunks = buildChunks({ includeDsaThinking });
  return {
    chunkerVersion: CHUNKER_VERSION,
    totalChunks: chunks.length,
    chunkIds: chunks.map((c) => c.chunkId).sort(),
  };
}

if (require.main === module) {
  const includeDsaThinking = process.argv.includes('--dsa-preview');
  const manifest = generateManifest({ includeDsaThinking });
  const output = includeDsaThinking ? DSA_PREVIEW_MANIFEST_PATH : MANIFEST_PATH;
  fs.writeFileSync(output, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${manifest.totalChunks} chunk IDs to ${path.relative(process.cwd(), output)}.`);
}

module.exports = { MANIFEST_PATH, DSA_PREVIEW_MANIFEST_PATH, generateManifest };
