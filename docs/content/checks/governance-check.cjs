// Read-only governance check. Loading notes uses local Markdown, never seed configuration or a database.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { checkNotesSubject } = require('../../../server/src/modules/notes/notes.validators');

const root = path.resolve(__dirname, '../../..');
const read = file => fs.readFileSync(path.resolve(root, file));
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const register = JSON.parse(read(process.argv[2] || 'docs/content/CONTENT_REGISTER.json'));
const baseline = JSON.parse(read('docs/research/data/phase-0-baseline.json'));
const topicCatalog = JSON.parse(read('server/src/modules/learning/topicCatalog.json'));
const canonicalTopics = new Map(topicCatalog.sections.flatMap(section =>
  section.topics.map(topic => [topic.id, { ...topic, sectionId: section.id }])));
const unique = (items, label) => assert.equal(new Set(items).size, items.length, `Duplicate ${label}`);
const exists = file => assert.ok(typeof file === 'string' && fs.existsSync(path.resolve(root, file)), `Missing evidence/reference: ${file}`);
const oneOf = (value, allowed, label) => assert.ok(allowed.includes(value), `Invalid ${label}: ${value}`);
const byId = items => new Map(items.map(item => [item.id, item]));

assert.equal(register.schemaVersion, 1, 'Unsupported register version');
if (register.notesRefinement) {
  const batch = register.notesRefinement;
  const { buildNotesTeaching } = require('../../../server/scripts/export-notes-teaching.cjs');
  const { buildChunks } = require('../../../server/src/modules/knowledge/chunker');
  const models = JSON.parse(read(batch.model));
  assert.equal(models.length, batch.pilots);
  assert.deepEqual(buildNotesTeaching(models), JSON.parse(read(batch.export)));
  assert.equal(buildChunks().length, batch.localChunks);
  assert.equal(buildChunks({ includeNotesTeaching: false }).length, batch.previousChunks);
  assert.equal(batch.sourceTextChanged, false);
  assert.equal(batch.progressMigration, false);
  assert.equal(batch.liveIngestion, 'not-run');
  [batch.sourceNotes, batch.audit, batch.evidence].forEach(exists);
}
if (register.backendCompletion) {
  const batch = register.backendCompletion;
  const { buildBackendKnowledge } = require('../../../server/scripts/export-backend-knowledge.cjs');
  const { buildChunks, sha256 } = require('../../../server/src/modules/knowledge/chunker');
  const coverage = JSON.parse(read(batch.coverage));
  assert.equal(coverage.chapters, 401);
  assert.equal(coverage.unresolvedStructuralTargets, 0);
  assert.equal(batch.families, 34);
  assert.equal(batch.connectedCases, 8);
  assert.equal(batch.progressMigration, false);
  for (const [file, expected] of Object.entries(batch.contentHashes)) assert.equal(hash(read(file)), expected, `Stale Backend completion content: ${file}`);
  assert.deepEqual(JSON.parse(read(batch.knowledge.export)), buildBackendKnowledge());
  const previous = buildChunks({ includeBackend: false, includeNotesTeaching: false });
  const retained = JSON.parse(read('docs/research/data/backend-phase146-knowledge-baseline.json'));
  assert.equal(previous.length, retained.count);
  assert.equal(sha256(JSON.stringify(previous.map(chunk => ({ id: chunk.chunkId, hash: chunk.contentHash, embedKey: chunk.embedKey })))), retained.digest);
  assert.equal(buildChunks({ includeNotesTeaching: false }).length, batch.knowledge.localAndLiveTotal);
  exists(batch.evidence); exists(batch.knowledge.liveEvidence); exists(batch.knowledge.retrievalEvidence);
}
if (register.sqlCompletion) {
  const batch = register.sqlCompletion;
  const executed = JSON.parse(read('docs/content/checks/sql-practice-output.json'));
  const practiceDirectory = path.resolve(root, 'docs/content/sql/practice');
  const files = fs.readdirSync(practiceDirectory).filter(file => file.endsWith('.json')).sort();
  const sourceManifest = files.map(file => `docs/content/sql/practice/${file}:${hash(read(`docs/content/sql/practice/${file}`))}`).join('\n');
  assert.equal(hash(sourceManifest), executed.bindings.canonicalSources, 'SQL practice source checks are stale');
  assert.equal(hash(read('docs/content/checks/sql-practice.py')), executed.bindings.verifier, 'SQL practice verifier checks are stale');
  assert.equal(executed.families, 25);
  assert.equal(executed.checks.length, executed.cases);
  assert.ok(executed.checks.every(check => check.status === 'passed'));
  assert.equal(new Set(executed.downloadedStarterAndReferenceFamilies).size, 25);
  for (const [file, digest] of Object.entries(executed.bindings.artifacts)) assert.equal(hash(read(file)), digest, `Stale SQL artifact: ${file}`);
  const sql = require('../../../server/scripts/export-sql-knowledge.cjs');
  assert.deepEqual(JSON.parse(read('server/src/shared/content/sqlTeaching.json')), sql.buildSqlKnowledge());
  const { buildChunks, sha256 } = require('../../../server/src/modules/knowledge/chunker');
  const baselineSql = JSON.parse(read('docs/research/data/sql-phase5354-knowledge-baseline.json'));
  const legacy = buildChunks({ includeSql: false, includeBackend: false, includeNotesTeaching: false });
  assert.equal(legacy.length, baselineSql.chunks);
  assert.equal(sha256(JSON.stringify(legacy.map(chunk => [chunk.chunkId, chunk.contentHash]))), baselineSql.contentDigest);
  // This is SQL's historical checkpoint. Later additive teaching is checked
  // separately instead of rewriting the earlier preservation baseline.
  assert.equal(buildChunks({ includeBackend: false, includeNotesTeaching: false }).length, batch.knowledge.localTotal);
  assert.equal(batch.progressMigration, false);
}
if (register.lldDesignImplementation) {
  const batch = register.lldDesignImplementation;
  assert.equal(batch.phase, '6.2–6.3');
  assert.equal(batch.independentReview, 'pending');
  assert.equal(batch.learnerValidation, 'pending');
  exists(batch.sources);
  for (const file of batch.checks) exists(file.split('#')[0]);
  for (const [file, expected] of Object.entries(batch.contentSha256)) {
    // The original batch's catalogue fingerprint is historical. Its current
    // replacement is verified by the completion inventory below; old prose and
    // immutable archives still have to match their original evidence.
    if (file === 'client/src/data/lld/catalog.json' && register.lldCompletion) {
      const original = JSON.parse(read('docs/content/checks/lld-design-output.json'));
      assert.equal(expected, original.contentSha256[file]);
      continue;
    }
    assert.equal(hash(read(file).toString('utf8').replace(/\r\n/g, '\n')), expected, `Stale LLD content evidence: ${file}`);
  }
  const assets = JSON.parse(read('docs/content/checks/lld-design-output.json'));
  const executed = JSON.parse(read('docs/content/checks/lld-design-java-output.json'));
  const archive = hash(read('client/public/lld/downloads/prepstack-lld-design-v1.zip'));
  assert.equal(archive, assets.downloadSha256);
  assert.equal(archive, executed.downloadSha256);
  assert.equal(executed.baseline.failures + executed.baseline.errors + executed.baseline.skipped, 0);
  assert.equal(executed.mutations.length, 6);
  assert.ok(executed.mutations.every(item => item.killed && item.assertionFailures > 0));
}
if (register.lldCompletion) {
  const batch = register.lldCompletion;
  assert.equal(batch.phase, '6.4–6.7');
  assert.equal(batch.independentReview, 'pending');
  assert.equal(batch.learnerValidation, 'pending');
  batch.checks.forEach(file => exists(file.split('#')[0]));
  exists(batch.sources);
  const assets = JSON.parse(read('docs/content/checks/lld-complete-output.json'));
  assert.deepEqual([assets.guides, assets.cases, assets.assignments], [12, 8, 10]);
  for (const [file, expected] of Object.entries(assets.files)) {
    assert.equal(hash(read(file)), expected, `Stale completion asset: ${file}`);
  }
  const execution = JSON.parse(read('docs/content/checks/lld-complete-java-output.json'));
  assert.equal(execution.exports.length, 41);
  assert.ok(execution.exports.every(item => item.verified));
  for (const item of execution.exports) {
    assert.equal(hash(read(`client/public/lld/downloads/${item.archive}`)), item.sha256);
  }
  const mutations = JSON.parse(read('docs/content/checks/lld-complete-mutations-output.json'));
  assert.equal(mutations.mutations.length, 24);
  assert.ok(mutations.mutations.every(item => item.killed && item.assertionFailures > 0));
}
// Development guides are tracked separately from the released Notes inventory.
// A source edit invalidates the recorded self-check; it never grants release.
if (register.dsaThinkingPreparation) {
  const preparation = register.dsaThinkingPreparation;
  assert.equal(preparation.phase, '4.1');
  assert.equal(preparation.status, 'development-only');
  exists(preparation.sourceNotes);
  unique(preparation.guides.map(guide => guide.id), 'development guide');
  for (const guide of preparation.guides) {
    exists(guide.sourceFile);
    assert.equal(guide.sourceSha256, hash(read(guide.sourceFile).toString().replace(/\r\n/g, '\n')), 'Development guide checks are stale');
    assert.ok(guide.version && guide.claims.length, 'Missing guide version or claims');
    unique(guide.claims.map(claim => claim.id), 'development claim');
    for (const claim of guide.claims) {
      assert.ok(claim.fields.length && claim.sources.length, 'Missing development claim coverage');
      assert.equal(claim.sourceCheck, 'supported');
      for (const url of claim.sources) assert.equal(new URL(url).protocol, 'https:');
    }
    assert.equal(guide.checks.selfReview, 'passed');
    assert.equal(guide.checks.execution, 'passed');
    assert.equal(guide.checks.independentReview, 'pending');
    assert.equal(guide.checks.release, 'hold');
    exists(guide.checks.evidence);
  }
}
if (register.dsaThinkingLinear) {
  require('./dsa-linear-governance.cjs').checkLinearBatch(register.dsaThinkingLinear);
}
assert.equal(register.baselineRevision, baseline.baselineCommit, 'Baseline revision changed');
if (register.dsaThinkingIntegration) {
  const integration = register.dsaThinkingIntegration;
  assert.equal(integration.phase, '4.5');
  assert.equal(integration.status, 'owner-approved-for-production');
  assert.equal(integration.release, 'owner-approved-for-production');
  assert.equal(register.productionRelease.approvedBy, 'owner');
  assert.equal(register.productionRelease.independentReviewClaim, false);
  assert.equal(integration.independentReview, 'pending');
  assert.equal(integration.progressMigration, false);
  exists(integration.sourceNotes); exists(integration.evidence); exists(integration.export);
  const exported = read(integration.export).toString('utf8').replace(/\r\n/g, '\n');
  assert.equal(hash(exported), integration.sha256, 'DSA Knowledge export checks are stale');
  const units = JSON.parse(exported);
  assert.equal(units.length, integration.units);
  assert.equal(new Set(units.map(unit => unit.guideId)).size, integration.guides);
  const published = JSON.parse(read('server/src/modules/knowledge/knowledge-manifest.json'));
  const preview = JSON.parse(read('server/src/modules/knowledge/dsa-preview-manifest.json'));
  assert.equal(published.totalChunks, integration.publishedChunks + (register.notesRefinement?.pilots || 0));
  assert.equal(preview.totalChunks, integration.previewChunks + (register.notesRefinement?.pilots || 0));
  assert.deepEqual(preview.chunkIds, published.chunkIds, 'Legacy manifest alias must match the public corpus');
  for (const unit of units) assert.ok(published.chunkIds.includes(`dsa:${unit.id}`), 'Approved DSA unit missing from public corpus');
}
if (register.dsaThinkingAdvanced) require('./dsa-advanced-governance.cjs').checkAdvancedBatch(register.dsaThinkingAdvanced);
assert.equal(register.decisions.dsaFirstLanguage, 'Java', 'Owner approved Java first');
assert.equal(register.decisions.independentReviewers, 'none available', 'Update the owner decision explicitly when reviewer availability changes');
assert.deepEqual(register.inheritedStatus, {
  claimAudit: 'pending', execution: 'pending', selfReview: 'pending', independentReview: 'pending', release: 'hold',
}, 'Unchecked topics must default to pending / release hold');
exists(register.sourceRegister);
exists(register.policy);
unique(register.batches.map(batch => batch.id), 'batch IDs');
unique(register.sections.map(section => section.sectionId), 'section IDs');
unique(register.claims.map(claim => claim.id), 'claim IDs');
unique(register.corrections.map(correction => correction.id), 'correction IDs');
const batches = byId(register.batches);
const claims = byId(register.claims);
const topics = new Map();
let topicCount = 0;
const additions = register.contentAdditions || [];
// Approved new lessons extend the frozen baseline; they must never replace it.
const sectionAdditions = register.sectionAdditions || [];
const baselineSectionIds = new Set(baseline.sectionManifests.map(section => section.id));
unique(sectionAdditions.map(section => section.sectionId), 'approved section additions');
for (const addition of sectionAdditions) {
  assert.ok(!baselineSectionIds.has(addition.sectionId), 'Existing section cannot be recorded as new');
  const section = register.sections.find(section => section.sectionId === addition.sectionId);
  assert.ok(section && section.subjectSlug === addition.subjectSlug, 'Invalid added section identity');
  assert.ok(addition.approval && addition.reason, 'Section addition needs explicit approval and scope');
  exists(addition.evidence);
}
assert.deepEqual(register.sections.map(section => section.sectionId).sort(),
  [...baselineSectionIds, ...sectionAdditions.map(section => section.sectionId)].sort(),
  'Original sections must remain and additions must be authorized');
unique(additions.map(topic => topic.canonicalTopicId), 'approved topic additions');
unique(topicCatalog.sections.flatMap(section => section.topics.map(topic => topic.id)), 'canonical topic IDs');
for (const addition of additions) {
  const identity = canonicalTopics.get(addition.canonicalTopicId);
  assert.ok(identity && identity.sectionId === addition.sectionId && identity.name === addition.name && identity.legacyIndex === null, 'Invalid added topic identity');
  assert.ok(addition.approval && addition.reason, 'Topic addition needs explicit approval and scope');
  exists(addition.evidence);
}
assert.deepEqual([...canonicalTopics.values()].filter(topic => topic.legacyIndex === null).map(topic => topic.id).sort(), additions.map(topic => topic.canonicalTopicId).sort(), 'Unapproved topic additions');

for (const batch of register.batches) {
  assert.ok(batch.accountableOwner, `Missing owner: ${batch.id}`);
  assert.ok(batch.sourceNotes.length, `Missing source leads: ${batch.id}`);
  batch.sourceNotes.forEach(exists);
  // No measured throughput is inferred from an empty report list.
  for (const report of batch.effortReports) {
    oneOf(report.stage, ['source', 'writing', 'execution', 'self-review', 'independent-review'], 'effort stage');
    assert.ok(Number.isFinite(report.minutes) && report.minutes > 0 && report.checker && report.date && report.scope, `Incomplete effort report: ${batch.id}`);
  }
}

// Preparation is a coverage/check plan, kept separate from topic accuracy and release status.
// Every section belongs to one small work batch; prerequisites must be scheduled earlier.
if (register.phase3Preparation) {
  assert.match(register.phase3Preparation.baselineRevision, /^[a-f0-9]{40}$/, 'Missing preparation revision');
  assert.ok(register.corrections.some(correction => correction.id === register.phase3Preparation.priorityCorrection), 'Unknown priority correction');
  const sectionById = new Map(register.sections.map(section => [section.sectionId, section]));
  const work = register.batches.flatMap(parent => {
    assert.ok(parent.preparation?.workBatches?.length, `Missing work plan: ${parent.id}`);
    return parent.preparation.workBatches.map(batch => ({ ...batch, subject: parent.subjectSlug }));
  });
  unique(work.map(batch => batch.id), 'work batch IDs');
  const covered = work.flatMap(batch => batch.sectionIds);
  unique(covered, 'work batch section assignments');
  assert.deepEqual([...covered].sort(), [...sectionById.keys()].sort(), 'Work batches do not cover every section');
  const assignment = new Map(work.flatMap((batch, index) => batch.sectionIds.map(id =>
    [id, { batchId: batch.id, rank: Number(batch.subphase) * 1000 + index }])));
  for (const [index, batch] of work.entries()) {
    assert.ok(batch.sectionIds.length >= 1 && batch.sectionIds.length <= 3, `Work batch must contain 1–3 sections: ${batch.id}`);
    const expectedPhase = batch.subject === 'hld'
      ? (batch.sectionIds.every(id => id.startsWith('hld-case-')) ? '3.6' : '3.5')
      : { dbms: '3.1', os: '3.2', cn: '3.3', oops: '3.4' }[batch.subject];
    assert.equal(batch.subphase, expectedPhase, `Wrong subphase: ${batch.id}`);
    assert.ok(batch.sectionIds.every(id => sectionById.get(id)?.subjectSlug === batch.subject), 'Work batch crosses subject ownership');
    assert.ok(batch.checkPlan && batch.sourceNotes.length, `Missing concrete checks/sources: ${batch.id}`);
    batch.sourceNotes.forEach(exists);
    unique(batch.prerequisiteSections, 'prerequisite references');
    for (const prerequisite of batch.prerequisiteSections) {
      const dependency = assignment.get(prerequisite);
      assert.ok(dependency && dependency.rank < Number(batch.subphase) * 1000 + index, `Unknown, cyclic or later prerequisite: ${batch.id} -> ${prerequisite}`);
    }
  }
}

for (const subject of baseline.notes) {
  const current = require(path.join(root, 'server/src/modules/notes/content', subject.slug));
  assert.deepEqual(checkNotesSubject(subject.slug, current), [], `Notes schema failed: ${subject.slug}`);
  const rows = register.sections.filter(section => section.subjectSlug === subject.slug);
  assert.deepEqual(rows.map(row => row.sectionId), current.sections.map(section => section.id), `Section coverage/order changed: ${subject.slug}`);
  for (const section of current.sections) {
    const row = rows.find(item => item.sectionId === section.id);
    assert.equal(batches.get(row.batchId)?.subjectSlug, subject.slug, `Invalid batch: ${section.id}`);
    assert.equal(row.sourceFile, `server/src/modules/notes/content/${subject.slug}/${section.id}.md`, 'Wrong section source');
    // Git may change line endings between Windows and Linux without changing the lesson.
    assert.equal(row.sha256, hash(read(row.sourceFile).toString('utf8').replace(/\r\n/g, '\n')), `Stale section snapshot: ${section.id}`);
    assert.equal(row.historicalLastChecked, section.lastChecked || null, 'Historical review date changed');
    assert.equal(row.topics.length, section.topics.length, `Topic coverage changed: ${section.id}`);
    row.topics.forEach((topic, index) => {
      assert.equal(topic.locator, `${section.id}#topic-${index + 1}`, 'Wrong audit locator');
      // Audit positions may move; the assigned identity and original aliases must not.
      const identity = canonicalTopics.get(topic.canonicalTopicId);
      assert.ok(identity && identity.sectionId === section.id && identity.name === topic.name, `Wrong canonical topic ID: ${topic.locator}`);
      assert.equal(topic.name, section.topics[index].name, `Topic moved: ${topic.locator}`);
      assert.equal(topic.sha256, hash(JSON.stringify(section.topics[index])), `Stale topic snapshot: ${topic.locator}`);
      assert.ok(!topics.has(topic.locator), `Duplicate topic: ${topic.locator}`);
      unique(topic.claims, 'topic claim references');
      topics.set(topic.locator, topic);
      topicCount++;
    });
  }
}
assert.equal(register.batches.length, baseline.notes.length, 'Unexpected batch count');
assert.equal(register.sections.length, baseline.notes.reduce((n, subject) => n + subject.sections, 0) + sectionAdditions.length, 'Unexpected sections');
unique([...topics.values()].map(topic => topic.canonicalTopicId), 'registered canonical topic IDs');
assert.equal(topicCount, baseline.notes.reduce((n, subject) => n + subject.topics, 0) + additions.length, 'Unexpected topic total');
assert.equal(topicCount, canonicalTopics.size, 'Unregistered canonical topics');

for (const claim of register.claims) {
  const target = claim.scope === 'section'
    ? register.sections.find(section => section.sectionId === claim.sectionId)
    : topics.get(claim.topicLocator);
  assert.ok(target?.claims.includes(claim.id), `Unlinked claim: ${claim.id}`);
  assert.equal(claim.contentVersion, target.sha256, `Stale claim: ${claim.id}`);
  assert.ok(claim.text && claim.location && claim.assumptions && claim.checker && claim.checkedAt && claim.method && claim.disposition, `Incomplete claim: ${claim.id}`);
  assert.equal(new URL(claim.source.url).protocol, 'https:', 'Source must use HTTPS');
  assert.ok(claim.source.section && claim.source.version, `Missing source scope: ${claim.id}`);
  oneOf(claim.sourceCheck, ['pending', 'supported', 'contradicted'], 'claim source check');
  oneOf(claim.severity, ['critical', 'high', 'medium', 'low'], 'claim severity');
  exists(claim.evidence);
}
for (const section of register.sections) {
  unique(section.claims || [], 'section claim references');
  assert.ok((section.claims || []).every(id => claims.get(id)?.scope === 'section' && claims.get(id)?.sectionId === section.sectionId), 'Wrong section claim reference');
}
unique((register.claimHistory || []).map(claim => claim.id), 'historical claim IDs');
for (const claim of register.claimHistory || []) {
  assert.ok(!claims.has(claim.id) && claim.contentVersion && claim.text && claim.archiveReason && claim.archivedAt, 'Incomplete or active historical claim');
  exists(claim.evidence);
}
for (const correction of register.corrections) {
  assert.ok(register.sections.some(section => section.sectionId === correction.affectedSection), 'Unknown correction section');
  assert.ok(correction.affectedTopicLocators.length && correction.affectedTopicLocators.every(locator => topics.has(locator)), 'Unknown correction topic');
  assert.ok(correction.claimIds.length && correction.claimIds.every(id => claims.has(id)), 'Unknown correction claim');
  assert.ok(correction.owner && correction.expectedChange && correction.acceptanceChecks.length, 'Incomplete correction');
  oneOf(correction.severity, ['critical', 'high', 'medium', 'low'], 'correction severity');
  oneOf(correction.status, ['open', 'in-progress', 'awaiting-review', 'resolved'], 'correction status');
  if (correction.status === 'resolved') {
    assert.ok(correction.resolution?.evidence && correction.resolution?.reviewer && correction.resolution?.ownerApproval, 'Correction closed without acceptance and review');
    exists(correction.resolution.evidence);
  }
}

for (const topic of topics.values()) {
  assert.ok(topic.claims.every(id => claims.get(id)?.topicLocator === topic.locator), `Wrong topic claim reference: ${topic.locator}`);
  const checks = { ...register.inheritedStatus, ...topic.checks };
  oneOf(checks.claimAudit, ['pending', 'complete'], 'claim audit');
  oneOf(checks.execution, ['pending', 'passed', 'failed', 'not-applicable'], 'execution');
  oneOf(checks.selfReview, ['pending', 'passed', 'failed'], 'self review');
  oneOf(checks.independentReview, ['pending', 'passed', 'failed'], 'independent review');
  oneOf(checks.release, ['hold', 'released'], 'release');
  if (topic.checks) assert.equal(checks.contentVersion, topic.sha256, 'Checks do not cover current content');
  if (checks.claimAudit === 'complete') assert.ok(topic.claims.length && topic.claims.every(id => claims.get(id)?.sourceCheck === 'supported'), 'Claim audit incomplete or contradicted');
  if (checks.execution === 'passed' || checks.selfReview === 'passed') exists(checks.evidence);
  if (checks.execution === 'not-applicable') assert.ok(checks.executionReason, 'Missing non-executable reason');
  if (checks.independentReview === 'passed') {
    assert.ok(checks.humanReview?.name && checks.humanReview?.expertise && checks.humanReview?.date, 'Missing qualified human review');
    exists(checks.humanReview.evidence);
  }
  if (checks.release === 'released') {
    assert.ok(checks.claimAudit === 'complete' && ['passed', 'not-applicable'].includes(checks.execution) && checks.selfReview === 'passed' && checks.independentReview === 'passed' && checks.ownerApproval, 'Release gates unmet');
    assert.ok(!register.corrections.some(c => c.affectedTopicLocators.includes(topic.locator) && c.status !== 'resolved'), 'Release has unresolved corrections');
  }
}
console.log(`Governance OK: ${register.batches.length} batches, ${register.sections.length} sections, ${topicCount} topics, ${register.claims.length} claims, ${register.corrections.filter(c => c.status !== 'resolved').length} open corrections. Tracking check only; independent review remains pending.`);
