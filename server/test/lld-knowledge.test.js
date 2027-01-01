const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildLldTeaching, buildLldKnowledge } = require('../scripts/export-lld-knowledge.cjs');
const teaching = require('../src/shared/content/lldTeaching.json');
const { buildChunks, sha256 } = require('../src/modules/knowledge/chunker');
const { visibleSources } = require('../src/modules/knowledge/knowledge.sources');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');
const { inMemoryVectorSearch, keywordSearch } = require('../src/modules/knowledge/retriever');
const { verifyCitations, buildExtractiveResponse } = require('../src/modules/knowledge/knowledge.ask.service');

describe('Public LLD Knowledge explanations', () => {
  it('exports exactly the current public prose and keeps stable identities when reordered', async () => {
    assert.deepEqual(await buildLldKnowledge(), teaching);
    assert.ok(teaching.units.length > 80);
    assert.equal(new Set(teaching.units.map((unit) => unit.id)).size, teaching.units.length);
    for (const unit of teaching.units) {
      assert.ok(unit.id.length <= 100, `Citation identity too long: ${unit.id}`);
      assert.match(unit.url, /^\/lld\/(guides|cases)\/[a-z0-9-]+(?:\?stage=understand)?$/);
      assert.ok(unit.text.length < 5000, `Oversize teaching chunk ${unit.id}`);
    }
    const { pathToFileURL } = require('node:url');
    const path = require('node:path');
    const { guides } = await import(pathToFileURL(path.resolve(__dirname, '../../client/src/data/lld/guides.js')).href);
    const { cases } = await import(pathToFileURL(path.resolve(__dirname, '../../client/src/data/lld/cases.js')).href);
    const reordered = buildLldTeaching({ guides: [...guides].reverse(), cases: [...cases].reverse() });
    assert.deepEqual(new Map(reordered.units.map((unit) => [unit.id, unit])), new Map(teaching.units.map((unit) => [unit.id, unit])));
  });

  it('allowlists prose and excludes every code, answer, hint, assignment and private field', () => {
    const secret = 'MUST_NEVER_ENTER_KNOWLEDGE';
    const section = { title: 'Public rule', paragraphs: ['A rejection preserves existing state.'], code: secret, codeId: secret, excerpt: secret, bullets: [secret], table: { rows: [[secret]] }, task: { prompt: secret, hint: secret, answer: secret } };
    const result = buildLldTeaching({
      guides: [{ id: 'lld-guide-fixture', slug: 'fixture', title: 'Fixture', intro: 'Public introduction.', outcome: 'Public goal.', sections: [section], checkpoint: { answer: secret }, exercise: { prompt: secret, check: [secret] }, sources: [secret], privateDraft: secret, reference: secret, starter: secret }],
      cases: [{ id: 'lld-case-fixture', slug: 'fixture', title: 'Fixture case', intro: 'Public scope.', stages: { understand: { sections: [section], task: { prompt: secret, hint: secret, answer: secret } }, model: { sections: [{ title: secret, paragraphs: [secret] }] }, implement: { source: secret }, defend: { answer: secret } }, referenceSource: secret }],
      assignments: [{ prompt: secret, solution: secret }], privateDrafts: [secret],
    });
    assert.equal(result.units.length, 4);
    assert.ok(!JSON.stringify(result).includes(secret));
    assert.ok(JSON.stringify(result).includes('Public goal.'));
    assert.throws(() => buildLldTeaching({ guides: [{ id: 'private', slug: '../private', title: 'Bad', intro: 'Bad' }] }), /Invalid public LLD identity/);
    assert.throws(() => buildLldTeaching({ guides: [{ id: 'lld-guide-fixture', slug: 'fixture', title: 'Duplicate', sections: [section, section] }] }), /Duplicate/);
  });

  it('appends LLD without changing any of the 866 released IDs or content hashes', async () => {
    const baseline = buildChunks({ includeLld: false, includeSql: false, includeBackend: false, includeNotesTeaching: false });
    assert.equal(baseline.length, 866);
    assert.equal(sha256(JSON.stringify(baseline.map((chunk) => [chunk.chunkId, chunk.contentHash]))), '5748c00a6c00e19b33d4fa720b84d34c40b6893b71506859e8c390b01dc8183d');
    const all = buildChunks({ includeSql: false, includeBackend: false, includeNotesTeaching: false });
    assert.deepEqual(all.slice(0, baseline.length), baseline);
    assert.equal(all.length, baseline.length + teaching.units.length);
    assert.equal(new Set(all.map((chunk) => chunk.chunkId)).size, all.length);
    for (const chunk of all.slice(baseline.length)) {
      assert.equal(chunk.sourceType, 'lld');
      assert.equal(chunk.subject, 'lld');
      assert.ok(chunk.chunkId.startsWith('lld:lld-'));
      await new KnowledgeChunk({ ...chunk, embedding: [1, 0] }).validate();
    }
    assert.ok(visibleSources().$in.includes('lld'));
    assert.equal(visibleSources({ ask: true, subject: 'lld' }), 'lld');
    assert.ok(!visibleSources({ ask: true }).$in.includes('lld'));
    assert.equal(visibleSources({ ask: true, subject: 'behavioral' }), 'behavioral');
  });

  it('passes LLD filters through retrieval and retains valid source citations using local fixtures', async (t) => {
    const source = buildChunks().find((chunk) => chunk.sourceType === 'lld');
    const filters = [];
    const fixture = { ...source, embedding: [1, 0], embeddingDims: 2, score: 1 };
    t.mock.method(KnowledgeChunk, 'find', (filter) => {
      filters.push(filter);
      return { lean: async () => [fixture], select() { return this; }, sort() { return this; }, limit() { return this; } };
    });
    const found = await inMemoryVectorSearch({ queryEmbedding: [1, 0], subject: 'lld', sourceType: visibleSources({ ask: true, subject: 'lld' }), model: source.embeddingModel, dims: 2 });
    assert.equal(found[0].chunkId, source.chunkId);
    assert.equal(filters[0].subject, 'lld');
    assert.equal(filters[0].sourceType, 'lld');
    const keyword = await keywordSearch({ query: 'requirements', subject: 'lld', sourceType: 'lld' });
    assert.equal(keyword[0].url, source.url);
    assert.equal(filters[1].sourceType, 'lld');
    assert.deepEqual(filters[1].$text, { $search: 'requirements' });
    const quote = source.text.split('\n\n')[1].match(/^.*?[.!?](?:\s|$)/)[0].trim();
    const citations = verifyCitations([{ sectionId: source.sectionId, quote }], found);
    assert.equal(citations[0].url, source.url);
    assert.equal(citations[0].subject, 'lld');
    assert.equal(buildExtractiveResponse(found).citations[0].url, source.url);
    assert.deepEqual(verifyCitations([{ sectionId: source.sectionId, quote: 'Unprovided hidden solution.' }], found), []);
  });
});
