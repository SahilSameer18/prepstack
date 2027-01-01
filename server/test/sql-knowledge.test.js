const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildSqlTeaching, buildSqlKnowledge } = require('../scripts/export-sql-knowledge.cjs');
const teaching = require('../src/shared/content/sqlTeaching.json');
const { buildChunks, sha256 } = require('../src/modules/knowledge/chunker');
const { visibleSources } = require('../src/modules/knowledge/knowledge.sources');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');

describe('Public SQL Knowledge explanations', () => {
  it('exports current lesson prose with stable section identities', () => {
    assert.deepEqual(buildSqlKnowledge(), teaching);
    assert.equal(teaching.units.length, 95);
    assert.equal(new Set(teaching.units.map((unit) => unit.id)).size, 95);
    for (const unit of teaching.units) {
      assert.ok(unit.id.length <= 95);
      assert.match(unit.url, /^\/sql\/learn\/[a-z0-9-]+(?:#[a-z0-9-]+)?$/);
      assert.ok(unit.text.length <= 5000);
    }
  });

  it('allowlists prose and excludes task answers, hints, SQL, private drafts and sources', () => {
    const secret = 'NEVER_EXPORT_THIS_SQL_PRACTICE_ANSWER';
    const module = {
      id: 'sql-module-fixture', slug: 'fixture', title: 'Fixture', goal: 'A public goal.',
      sections: [{ id: 'stable-section', title: 'Public section', paragraphs: ['A public explanation.'],
        caseId: secret, sql: secret, expected: secret, answer: secret, bullets: [secret] }],
      checkpoint: { answer: secret }, hints: [secret], solution: secret,
      changed: { prompt: secret }, privateDraft: secret, sources: [secret],
    };
    const result = buildSqlTeaching([module]);
    assert.equal(result.units.length, 2);
    assert.ok(!JSON.stringify(result).includes(secret));
    assert.deepEqual(buildSqlTeaching([module, { ...module, id: 'sql-module-other', slug: 'other' }]),
      buildSqlTeaching([{ ...module, id: 'sql-module-other', slug: 'other' }, module]));
    assert.throws(() => buildSqlTeaching([{ ...module, slug: '../private' }]), /Invalid/);
    assert.throws(() => buildSqlTeaching([module, module]), /Duplicate/);
  });

  it('appends SQL without changing any of the 984 existing chunks', async () => {
    const previous = buildChunks({ includeSql: false, includeBackend: false, includeNotesTeaching: false });
    assert.equal(previous.length, 984);
    // The previous production manifest and every content hash remain an independent baseline.
    const baseline = require('../../docs/research/data/sql-phase5354-knowledge-baseline.json');
    assert.equal(sha256(JSON.stringify(previous.map((chunk) => [chunk.chunkId, chunk.contentHash]))), baseline.contentDigest);
    const all = buildChunks({ includeBackend: false, includeNotesTeaching: false });
    assert.deepEqual(all.slice(0, previous.length), previous);
    assert.equal(all.length, previous.length + teaching.units.length);
    for (const chunk of all.slice(previous.length)) {
      assert.equal(chunk.sourceType, 'sql');
      assert.equal(chunk.subject, 'sql');
      assert.ok(chunk.chunkId.startsWith('sql:sql-module-'));
      await new KnowledgeChunk({ ...chunk, embedding: [1, 0] }).validate();
    }
    assert.ok(visibleSources().$in.includes('sql'));
    assert.equal(visibleSources({ ask: true, subject: 'sql' }), 'sql');
    assert.ok(!visibleSources({ ask: true }).$in.includes('sql'));
  });
});
