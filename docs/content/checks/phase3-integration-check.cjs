// Read-only integration gate: current lessons must agree with progress IDs, planning,
// Knowledge chunks and the recorded technical checks. No database or .env access.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '../../..');
const load = file => require(path.join(root, file));
const register = load(process.argv[2] || 'docs/content/CONTENT_REGISTER.json');
const identities = load('server/src/modules/learning/topicCatalog.json');
const { getCatalog, resolveActivity, contentVersion } = load('server/src/modules/learning/learningCatalog');
const { buildChunks } = load('server/src/modules/knowledge/chunker');
const { generateManifest } = load('server/scripts/buildKnowledgeManifest');
const { loadPlanData } = load('server/src/modules/plan/planData');
const { sectionStats } = load('server/src/modules/notes/notesStats');
const { checkContentLinks } = load('server/src/shared/content/contentLinks');
const catalog = getCatalog();
const plan = loadPlanData();
const chunks = buildChunks();
const chunkById = new Map(chunks.map(chunk => [chunk.chunkId, chunk]));
const subjects = ['dbms', 'os', 'cn', 'oops', 'hld'];
const notes = Object.fromEntries(subjects.map(subject => [subject, load('server/src/modules/notes/content/' + subject)]));

// Curriculum order choices, not a universal dependency graph or a mastery score.
const before = {
  dbms: [['dbms-functional-dependency','dbms-normalization'], ['dbms-transactions','dbms-concurrency-control'], ['dbms-sql','dbms-advanced-concepts']],
  os: [['os-processes','os-threads'], ['os-synchronization','os-deadlocks'], ['os-memory-management','os-virtual-memory']],
  cn: [['cn-ip-addressing','cn-subnetting'], ['cn-transport-layer','cn-http-https-tls'], ['cn-dns-email','cn-key-flows']],
  oops: [['oops-basics','oops-polymorphism'], ['oops-java-keywords','oops-generics'], ['oops-solid-principles','oops-design-patterns']],
  hld: [['hld-approach-estimation','hld-scaling-basics'], ['hld-consistency-cap','hld-consensus-coordination']],
};

async function main() {
  const { roadmaps } = await import(pathToFileURL(path.join(root, 'client/src/data/roadmaps.js')).href);
  const sheets = ['blind75','neetCodeSeed','striverSDESeed','striverA2ZSeed','loveBabbarSeed']
    .map(file => load('server/src/modules/sheets/seeds/sheetSeeds/' + file).data);
  assert.deepEqual(checkContentLinks({notes, sheets, roadmaps}), []);
  assert.deepEqual(generateManifest(), load('server/src/modules/knowledge/knowledge-manifest.json'));
  assert.equal(chunkById.size, chunks.length, 'Duplicate Knowledge IDs');
  let topics = 0, quizzes = 0, diagrams = 0, executed = 0, conceptual = 0;
  console.log('Phase 3 integration: local structure and compatibility, not independent review.');
  for (const subject of subjects) {
    const ordered = notes[subject].sections;
    const positions = new Map(ordered.map((s, i) => [s.id, i]));
    for (const [first, second] of before[subject]) {
      assert.ok(positions.has(first) && positions.has(second) && positions.get(first) < positions.get(second), `Prerequisite order: ${first} -> ${second}`);
    }
    if (subject === 'hld') assert.equal(ordered.findIndex(s => s.id.startsWith('hld-case-')), 11);
    for (const [index, section] of ordered.entries()) {
      assert.equal(section.links.next, ordered[index + 1]?.id || null);
      const row = register.sections.find(s => s.sectionId === section.id);
      const identity = identities.sections.find(s => s.id === section.id);
      assert.equal(contentVersion(section), row.contentVersion);
      assert.deepEqual(identity.topics.map(t => t.name).sort(), section.topics.map(t => t.name).sort());
      const planned = plan.notes[subject].find(s => s.id === section.id);
      assert.equal(planned.readMinutes, sectionStats(section).readMinutes);
      assert.equal(resolveActivity({kind:'notes-section',id:`${subject}:${section.id}`}).url, `/notes/${subject}/${section.id}`);
      const overview = chunkById.get(section.id + '#overview');
      assert.ok(overview && section.overview.every(p => overview.text.includes(p)));
      assert.ok(section.mistakes.every(text => overview.text.includes(text)), `Stale overview mistakes: ${section.id}`);
      for (const topic of section.topics) {
        const id = identity.topics.find(t => t.name === topic.name);
        const chunk = chunkById.get(id.legacyChunkId || 'topic:' + id.id);
        assert.ok(chunk && chunk.subject === subject && chunk.sectionId === section.id);
        for (const field of ['definition','why','example','failure']) assert.ok(chunk.text.includes(topic[field]), `Missing ${field}: ${id.id}`);
        assert.equal(resolveActivity({kind:'notes-topic',id:id.id}).version, contentVersion(topic));
        const recorded = row.topics.find(t => t.canonicalTopicId === id.id);
        const checks = {...register.inheritedStatus, ...recorded.checks};
        assert.equal(checks.claimAudit, 'complete', id.id);
        assert.equal(checks.selfReview, 'passed', id.id);
        assert.ok(['passed','not-applicable'].includes(checks.execution), `Unfinished execution disposition: ${id.id}`);
        assert.ok(recorded.claims.length, `Missing current claims: ${id.id}`);
        if (checks.execution === 'passed') executed++; else conceptual++;
        if (id.legacyIndex !== null) assert.equal(catalog.legacyTopics.get(`${section.id}#topic-${id.legacyIndex + 1}`).id, id.id);
      }
      const diagramCount = section.diagrams?.length || 0;
      topics += section.topics.length; quizzes += section.quiz.length; diagrams += diagramCount;
      console.log(`${subject}/${section.id}: ${section.topics.length} topics, ${section.quiz.length} quiz answers, ${diagramCount} diagrams, ${planned.readMinutes} reading min; IDs/chunks/checks mapped`);
    }
  }
  // getCatalog validates the existing skill DAG/resources; it remains a three-skill seed.
  for (const skill of catalog.skills.values()) for (const ref of skill.resources) assert.ok(resolveActivity(ref));
  console.log(`PASS: ${subjects.length} subjects / ${register.sections.length} sections / ${topics} topics / ${quizzes} quiz answers / ${diagrams} diagrams; ${chunks.length} chunks; ${executed} scoped execution and ${conceptual} conceptual dispositions; ${catalog.skills.size} current skills.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
