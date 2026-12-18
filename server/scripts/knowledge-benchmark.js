// Knowledge Engine benchmark: compares MongoDB $text keyword baseline vs vector retrieval
// on server/test/fixtures/knowledge-eval.json (dev / holdout splits).
//
// Usage:
//   npm run benchmark:knowledge -- --baseline-only            (no API calls, uses in-memory MongoDB)
//   npm run benchmark:knowledge -- --split dev                (compares keyword vs vector on dev)
//   npm run benchmark:knowledge -- --split holdout            (run ONCE after tuning on dev)
const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { buildChunks } = require('../src/modules/knowledge/chunker');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');
const { embedQuery } = require('../src/modules/knowledge/embedder');
const { retrieve } = require('../src/modules/knowledge/retriever');
const { deduplicateBySection } = require('../src/modules/knowledge/knowledge.service');
const { wilson, formatPct, formatRange } = require('./lib/benchmark-metrics');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const flag = (name) => process.argv.includes(`--${name}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function scoreMetrics(rows) {
  const n = rows.length;
  const hit1 = rows.filter((r) => r.rank === 1).length;
  const hit3 = rows.filter((r) => r.rank > 0 && r.rank <= 3).length;
  const hit5 = rows.filter((r) => r.rank > 0 && r.rank <= 5).length;
  const mrr = n ? rows.reduce((s, r) => s + (r.rank > 0 ? 1 / r.rank : 0), 0) / n : 0;
  return {
    n,
    hit1: n ? hit1 / n : 0,
    hit3: n ? hit3 / n : 0,
    hit5: n ? hit5 / n : 0,
    mrr,
    intervals: {
      hit1: wilson(hit1, n),
      hit3: wilson(hit3, n),
      hit5: wilson(hit5, n),
    },
  };
}

function printReport(title, rows) {
  const overall = scoreMetrics(rows);
  console.log(`\n${title} (n=${overall.n})`);
  console.log(`  hit@1: ${formatPct(overall.hit1)} (95% CI ${formatRange(overall.intervals.hit1)})`);
  console.log(`  hit@3: ${formatPct(overall.hit3)} (95% CI ${formatRange(overall.intervals.hit3)})`);
  console.log(`  hit@5: ${formatPct(overall.hit5)} (95% CI ${formatRange(overall.intervals.hit5)})`);
  console.log(`  MRR:   ${overall.mrr.toFixed(3)}`);

  for (const type of ['direct', 'paraphrase', 'hinglish']) {
    const sub = rows.filter((r) => r.type === type);
    if (!sub.length) continue;
    const m = scoreMetrics(sub);
    console.log(`    ${type.padEnd(11)} n=${String(m.n).padEnd(2)} | hit@1 ${formatPct(m.hit1).padStart(6)} | hit@3 ${formatPct(m.hit3).padStart(6)} | MRR ${m.mrr.toFixed(3)}`);
  }
}

async function runEval(items, { useVector = false, paceMs = 700 } = {}) {
  const rows = [];
  for (const item of items) {
    let queryEmbedding = null;
    if (useVector) {
      queryEmbedding = await embedQuery(item.question, { checkBudget: false });
      if (paceMs > 0) await sleep(paceMs);
    }
    const { results } = await retrieve({
      query: item.question,
      queryEmbedding,
      limit: 15,
      sourceType: 'notes',
    });
    const deduped = deduplicateBySection(results, 5);
    const gold = new Set(item.goldSectionIds);
    const idx = deduped.findIndex((r) => gold.has(r.sectionId));
    rows.push({
      id: item.id,
      type: item.type,
      rank: idx === -1 ? 0 : idx + 1,
      topScore: deduped[0]?.score ?? 0,
      secondScore: deduped[1]?.score ?? 0,
    });
  }
  return rows;
}

if (require.main === module) {
  (async () => {
    const split = arg('split', 'dev');
    const baselineOnly = flag('baseline-only');
    const paceMs = Number(arg('pace', 700));
    const all = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'test', 'fixtures', 'knowledge-eval.json'), 'utf8'));
    const items = all.filter((x) => (split === 'all' || x.split === split) && x.type !== 'out_of_scope');

    let mongoMem = null;
    try {
      if (baselineOnly) {
        mongoMem = await MongoMemoryServer.create();
        await mongoose.connect(mongoMem.getUri());
        await KnowledgeChunk.init();
        const dummy = new Array(768).fill(0);
        dummy[0] = 1;
        await KnowledgeChunk.insertMany(buildChunks().map((c) => ({ ...c, embedding: dummy })));
      } else {
        if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required unless --baseline-only is set');
        await mongoose.connect(process.env.MONGO_URI);
      }

      console.log(`Evaluating ${items.length} questions (split=${split})...`);
      const keywordRows = await runEval(items, { useVector: false });
      printReport('Keyword baseline ($text)', keywordRows);

      if (!baselineOnly) {
        const vectorRows = await runEval(items, { useVector: true, paceMs });
        printReport('Vector search (gemini-embedding-001)', vectorRows);
      }
    } catch (err) {
      console.error('benchmark:knowledge failed:', err.message);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect().catch(() => {});
      if (mongoMem) await mongoMem.stop().catch(() => {});
    }
  })();
}

module.exports = { scoreMetrics, runEval };
