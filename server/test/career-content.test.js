const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildCareerKnowledge } = require('../scripts/export-career-knowledge.cjs');
const bank = require('../src/shared/content/behavioralQuestions.json');
const teaching = require('../src/shared/content/careerTeaching.json');
const { buildChunks } = require('../src/modules/knowledge/chunker');
const { visibleSources } = require('../src/modules/knowledge/knowledge.sources');

describe('Public Career content and Knowledge contract', () => {
  it('keeps the generated bank and full teaching export aligned with authored sources', async () => {
    const built = await buildCareerKnowledge();
    assert.deepEqual(built.bank, bank);
    assert.deepEqual(built.teaching, teaching);
    assert.equal(bank.length, 65);
    assert.equal(teaching.supplements.length, 16);
    assert.deepEqual([...new Set(bank.map((question) => question.id))].sort((a, b) => a - b), Array.from({ length: 65 }, (_, index) => index + 1));
  });

  it('retains original chunk identities and includes complete additional answers and defense areas', () => {
    const chunks = new Map(buildChunks().map((chunk) => [chunk.chunkId, chunk]));
    for (let id = 1; id <= 65; id++) {
      const chunk = chunks.get(`behavioral-${id}`);
      assert.ok(chunk, `Missing question ${id}`);
      assert.ok(chunk.text.includes('Fictional workplace example'));
      assert.ok(chunk.text.includes('Authored follow-up:'));
      assert.equal(new URL(chunk.url, 'https://example.com').searchParams.get('question'), String(id));
    }
    for (const item of teaching.supplements) {
      const chunk = chunks.get(`behavioral-${item.id}`);
      assert.equal(chunk.text, item.text);
      assert.equal(chunk.url, item.url);
    }
  });

  it('allows Career Ask explicitly without adding it to technical Ask', () => {
    assert.equal(visibleSources({ ask: true, subject: 'behavioral' }), 'behavioral');
    assert.ok(!visibleSources({ ask: true }).$in.includes('behavioral'));
    assert.ok(!visibleSources({ ask: true, subject: 'os' }).$in.includes('behavioral'));
    assert.ok(visibleSources().$in.includes('behavioral'));
  });
});
