// Knowledge Engine benchmark: compares MongoDB $text keyword baseline vs vector retrieval
// AND evaluates abstention accuracy on out_of_scope traps at askMinScore.
//
// Usage:
//   npm run benchmark:knowledge -- --baseline-only
//   npm run benchmark:knowledge -- --split dev
//   npm run benchmark:knowledge -- --split holdout
//   npm run benchmark:knowledge -- --file test/fixtures/knowledge-eval-v2.json --min-score 0.68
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

  const types = [...new Set(rows.map((r) => r.type))];
  for (const type of types) {
    const sub = rows.filter((r) => r.type === type);
    const m = scoreMetrics(sub);
    console.log(`    ${type.padEnd(11)} n=${String(m.n).padEnd(2)} | hit@1 ${formatPct(m.hit1).padStart(6)} | hit@3 ${formatPct(m.hit3).padStart(6)} | MRR ${m.mrr.toFixed(3)}`);
  }

  const misses = rows.filter((r) => r.rank === 0 || r.rank > 3);
  if (misses.length) {
    console.log(`  misses (outside top 3): ${misses.map((m) => `${m.id}(rank=${m.rank},score=${m.topScore.toFixed(3)})`).join(', ')}`);
  }
}

function printAbstentionReport(inScopeRows, oosRows, minScore) {
  if (!oosRows.length) return;
  const blocked = oosRows.filter((r) => r.topScore < minScore);
  const falseAbstain = inScopeRows.filter((r) => r.topScore < minScore);
  const sortedIn = inScopeRows.map((r) => r.topScore).sort((a, b) => a - b);
  const sortedOos = oosRows.map((r) => r.topScore).sort((a, b) => a - b);

  console.log(`\nAbstention check at askMinScore=${minScore.toFixed(2)}`);
  console.log(`  OOS blocked (0 LLM calls): ${blocked.length}/${oosRows.length} (${formatPct(blocked.length / oosRows.length)})`);
  console.log(`  In-scope false abstains:   ${falseAbstain.length}/${inScopeRows.length} (${formatPct(falseAbstain.length / inScopeRows.length)})`);
  console.log(`  In-scope score min/med/max: ${sortedIn[0]?.toFixed(3)} / ${sortedIn[Math.floor(sortedIn.length / 2)]?.toFixed(3)} / ${sortedIn.at(-1)?.toFixed(3)}`);
  console.log(`  OOS      score min/med/max: ${sortedOos[0]?.toFixed(3)} / ${sortedOos[Math.floor(sortedOos.length / 2)]?.toFixed(3)} / ${sortedOos.at(-1)?.toFixed(3)}`);

  const leaked = oosRows.filter((r) => r.topScore >= minScore);
  if (leaked.length) {
    console.log('  OOS leaked (scored >= minScore):');
    for (const l of leaked) console.log(`    - ${l.id}: score=${l.topScore.toFixed(3)} -> ${l.topSection}`);
  }
  if (falseAbstain.length) {
    console.log('  In-scope falsely abstained:');
    for (const f of falseAbstain) console.log(`    - ${f.id}: score=${f.topScore.toFixed(3)}`);
  }

  console.log('\n  Threshold sweep (OOS blocked / false abstains):');
  for (const t of [0.68, 0.72, 0.75, 0.78, 0.80, 0.82, 0.84]) {
    const b = oosRows.filter((r) => r.topScore < t).length;
    const fa = inScopeRows.filter((r) => r.topScore < t).length;
    console.log(`    ${t.toFixed(2)}: blocked ${b}/${oosRows.length} (${formatPct(b / oosRows.length)}) | false-abstain ${fa}/${inScopeRows.length} (${formatPct(fa / inScopeRows.length)})`);
  }
}

async function runEval(items, { useVector = false, paceMs = 250 } = {}) {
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
    const idx = item.type === 'out_of_scope' ? -1 : deduped.findIndex((r) => gold.has(r.sectionId));
    rows.push({
      id: item.id,
      type: item.type,
      rank: idx === -1 ? 0 : idx + 1,
      topScore: deduped[0]?.score ?? 0,
      topSection: deduped[0]?.sectionId ?? '',
      secondScore: deduped[1]?.score ?? 0,
    });
  }
  return rows;
}

if (require.main === module) {
  (async () => {
    const fileArg = arg('file', null);
    const split = arg('split', fileArg ? 'all' : 'dev');
    const baselineOnly = flag('baseline-only');
    const paceMs = Number(arg('pace', 250));
    const minScore = Number(arg('min-score', process.env.KNOWLEDGE_ASK_MIN_SCORE || 0.68));
    const evalPath = fileArg
      ? path.resolve(__dirname, '..', fileArg)
      : path.join(__dirname, '..', 'test', 'fixtures', 'knowledge-eval.json');
    const all = JSON.parse(fs.readFileSync(evalPath, 'utf8'));
    const chosen = split === 'all' ? all : all.filter((x) => x.split === split);
    const inScope = chosen.filter((x) => x.type !== 'out_of_scope');
    const oos = chosen.filter((x) => x.type === 'out_of_scope');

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

      console.log(`Evaluating ${inScope.length} in-scope + ${oos.length} out_of_scope questions from ${path.basename(evalPath)} (split=${split})...`);
      const keywordRows = await runEval(inScope, { useVector: false });
      printReport('Keyword baseline ($text)', keywordRows);

      if (!baselineOnly) {
        const vectorIn = await runEval(inScope, { useVector: true, paceMs });
        printReport('Vector search (gemini-embedding-001)', vectorIn);
        if (oos.length) {
          const vectorOos = await runEval(oos, { useVector: true, paceMs });
          printAbstentionReport(vectorIn, vectorOos, minScore);
        }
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
