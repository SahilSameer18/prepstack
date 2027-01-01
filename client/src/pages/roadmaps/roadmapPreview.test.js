import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import preview from '../../data/roadmapPreview.json' with { type: 'json' };
import curriculum from '../../../../docs/content/roadmap-curriculum.json';
import baseline from '../../../../docs/content/checks/roadmap-phase80-baseline.json';
import activities from '../../../../docs/content/roadmap-activities.json';
import { roadmapCatalog } from '../../data/roadmapCatalog';
import { roadmaps } from '../../data/roadmaps';
import { allPages } from '../../seo/pages';
import { nextCoreItem, previewFragment, resolvePreviewSelection, topicDefinitions } from './roadmapPreview';
import { buildMapRows, coreStepNumber, isMapView, roadmapViewSearch } from './roadmapMapModel';

const require = createRequire(import.meta.url);
const { render, target } = require('../../../../server/scripts/export-roadmap-preview.cjs');
const { validate } = require('../../../../docs/content/checks/roadmap-phase81-check.cjs');
const { validateActivities } = require('../../../../docs/content/checks/roadmap-activities-check.cjs');
const frontend = preview.paths.find(path => path.slug === 'frontend');

describe('approved roadmap reading and topic tasks', () => {
  it('maps every existing step exactly once and anchors optional branches to recorded prerequisites', () => {
    for (const path of roadmapCatalog) {
      const before = JSON.stringify(path);
      const rows = buildMapRows(path.steps);
      const mapped = rows.flatMap(row => [row.step.id, ...row.branches.map(step => step.id)]);
      expect(mapped.sort()).toEqual(path.steps.map(step => step.id).sort());
      expect(rows.map(row => row.step.id)).toEqual(path.steps.filter(step => step.depth !== 'optional').map(step => step.id));
      expect(rows.map(row => row.number)).toEqual(rows.map((_, index) => index + 1));
      expect(JSON.stringify(path)).toBe(before);
    }
    const rows = buildMapRows(roadmapCatalog.find(path => path.slug === 'frontend').steps);
    expect(rows.find(row => row.step.id === 'css-advanced').branches.map(step => step.id)).toEqual(['css-frameworks']);
    expect(rows.find(row => row.step.id === 'react-basics').branches.map(step => step.id)).toEqual(['nextjs']);
    expect(coreStepNumber(roadmapCatalog[0].steps, 'production-deployment')).toBe(7);
    expect(coreStepNumber(roadmapCatalog[0].steps, 'nextjs')).toBeNull();
  });

  it('handles indirect optional prerequisites without mutating or looping over cycles', () => {
    const steps = [
      { id: 'a', prerequisites: [] },
      { id: 'b', prerequisites: ['a'] },
      { id: 'extra', depth: 'optional', prerequisites: ['b'] },
      { id: 'follow-up', depth: 'optional', prerequisites: ['extra'] },
      { id: 'unlinked', depth: 'optional', prerequisites: ['unknown'] },
    ];
    expect(buildMapRows(steps)[1].branches.map(step => step.id)).toEqual(['extra', 'follow-up', 'unlinked']);
    steps[2].prerequisites = ['follow-up'];
    expect(buildMapRows(steps).flatMap(row => row.branches)).toHaveLength(3);
  });

  it('keeps old fragment readers and explicit view URLs compatible', () => {
    expect(isMapView('', '')).toBe(true);
    expect(isMapView('', '#javascript-core')).toBe(false);
    expect(isMapView('?view=map', '#javascript-core')).toBe(true);
    expect(isMapView('?view=read', '')).toBe(false);
    expect(isMapView('?view=unknown', '#javascript-core')).toBe(false);
    expect(roadmapViewSearch('?campaign=student&view=map', 'read')).toBe('?campaign=student&view=read');
    expect(roadmapViewSearch('?view=map&view=read', 'read')).toBe('?view=read');
  });
  it('exports all 290 authored group activities and 44 candidate projects without losing original identities', () => {
    expect(validateActivities(activities, curriculum)).toMatchObject({ paths: 16, groups: 290, candidateProjects: 44 });
    for (const path of preview.paths) {
      for (const step of path.milestones) {
        for (const group of step.groups) {
          expect(group.activity).toEqual(activities.paths[path.slug][`${step.id}/${group.id}`]);
        }
        if (path.candidate) expect(step.project).toEqual(activities.candidateProjects[path.slug][step.id]);
      }
    }
  });

  it('rejects unsafe links, missing coverage and false publication/progress claims', () => {
    for (const mutate of [
      copy => { copy.paths.frontend['javascript-core/functions-and-scope'].learn.href = 'javascript:alert(1)'; },
      copy => { delete copy.paths.frontend['javascript-core/functions-and-scope']; },
      copy => { copy.review.publication = 'published'; },
      copy => { copy.review.progressWrites = true; },
      copy => { copy.candidateProjects['data-engineering']['de-01'].estimate = 1; },
      copy => { copy.candidateProjects['forward-deployed-engineering']['fde-04'].deliverables.push('Optional AI is now required'); },
    ]) {
      const copy = structuredClone(activities);
      mutate(copy);
      expect(() => validateActivities(copy, curriculum)).toThrow();
    }
  });

  it('keeps self-checks ungraded, corrections explicit and FDE AI optional', () => {
    expect(Object.keys(activities.clarifications)).toHaveLength(6);
    expect(activities.clarifications['dsa/dynamic-programming']).toMatch(/number of ways/);
    for (const group of preview.paths.flatMap(path => path.milestones.flatMap(step => step.groups))) {
      expect(group.activity.evaluation).toBe('manual-self-check');
      expect(group.activity).not.toHaveProperty('score');
      expect(group.activity).not.toHaveProperty('doneAt');
    }
    const step = preview.paths.find(path => path.slug === 'forward-deployed-engineering').milestones.find(step => step.id === 'fde-04');
    expect(step.groups.find(group => group.id === 'ai-workflow').depth).toBe('optional');
    expect(step.project.brief).toMatch(/conventional.*optional/);
    expect(step.project.optionalDeliverables).toHaveLength(1);
    expect(step.project.deliverables.join(' ')).not.toMatch(/retrieval|structured output/i);
  });

  it('matches its checked draft export without introducing progress or evidence fields', () => {
    validate(curriculum);
    expect(fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n')).toBe(render());
    expect(preview.paths).toHaveLength(16);
    expect(preview.paths.filter(path => path.candidate)).toHaveLength(7);
    expect(preview.paths.flatMap(path => path.milestones)).toHaveLength(127);
    const privateFields = /"(doneAt|evidence|legacyTopicsHash|contentHash|plannedMinutes)"\s*:/;
    expect(privateFields.test(JSON.stringify(preview))).toBe(false);
  });

  it('resolves stable milestone/group fragments and safely handles invalid fragments', () => {
    const hash = previewFragment('javascript-core', 'functions-and-scope');
    expect(resolvePreviewSelection(frontend, hash).group.title).toBe('Functions and scope');
    expect(resolvePreviewSelection(frontend, '#javascript-core/missing').milestone.id).toBe('javascript-core');
    expect(resolvePreviewSelection(frontend, '#javascript-core/missing').group).toBeNull();
    expect(resolvePreviewSelection(frontend, '#missing').milestone.id).toBe(frontend.milestones[0].id);
    expect(resolvePreviewSelection(frontend, '#%E0%A4%A').group).toBeNull();
  });

  it('defines relevant terms without matching unrelated substrings', () => {
    const group = { title: 'Closures and DOM', topics: ['JSON', 'SLOs', 'Ragged arrays'] };
    expect(topicDefinitions(group, preview.glossary).map(([term]) => term)).toEqual(['DOM', 'JSON', 'Closure', 'SLO']);
  });

  it('keeps the conventional FDE route independent of its optional AI group', () => {
    const fde = preview.paths.find(path => path.slug === 'forward-deployed-engineering');
    expect(fde.candidate).toBe(true);
    expect(fde.entryRequirements.some(entry => /AI application/.test(entry.title))).toBe(false);
    const groups = fde.milestones.find(step => step.id === 'fde-04').groups;
    expect(groups.find(group => group.id === 'conventional-workflow').depth).toBe('required');
    expect(groups.find(group => group.id === 'ai-workflow').prerequisites).toEqual(['AI application foundations']);
    expect(groups.find(group => group.id === 'ai-workflow').depth).toBe('optional');
  });

  it('keeps preview routes out of the public SEO catalog', () => {
    expect(allPages.some(page => page.path?.startsWith('/roadmaps/preview'))).toBe(false);
  });

  it('preserves planner/history sources while publishing a separate reading catalogue', () => {
    expect(roadmapCatalog).toHaveLength(16);
    expect(roadmapCatalog.slice(0, 9).map(path => [path.slug, path.steps.map(step => step.id).sort()])).toEqual(roadmaps.map(path => [path.slug, path.steps.map(step => step.id).sort()]));
    expect(roadmapCatalog.filter(path => path.planningSupported)).toHaveLength(9);
    // Reading routes and the Knowledge manifest deliberately change at release.
    // Planner/evidence/identity sources remain pinned, including reviewed follow-up fixes.
    const presentationFiles = new Set(['client/src/app.routes.jsx', 'client/src/pages/roadmaps/RoadmapDetail.jsx', 'server/src/modules/knowledge/knowledge-manifest.json']);
    // 4e10eca intentionally preserves sheet-topic destinations. Keep the historical baseline intact.
    const approvedSourceChanges = {
      'client/src/pages/roadmaps/roadmapLinks.js': '936300670fa79407fd953f2c19ad0ce1ed502da61f09a0acdf69794fab85382c',
      // 29 Dec: retain split-part outcomes before starting the shared review ladder.
      'server/src/modules/plan/planAdjust.js': '37c711bd7e5c9c4eca7c15709e3bc45b92c55d352499c03bba747042cea4debe',
      // 31 Dec (a65d62f): register DSA Thinking skills alongside unchanged baseline entries.
      'server/src/modules/learning/skillCatalog.json': '9b4e2f668c2238c5d617a739cc44045a59bda8f2437a62cf26a2804821eed8eb',
    };
    for (const [file, expected] of Object.entries(baseline.sourceHashes)) {
      if (presentationFiles.has(file)) continue;
      const location = fileURLToPath(new URL(`../../../../${file}`, import.meta.url));
      const text = fs.readFileSync(location, 'utf8').replace(/\r\n/g, '\n');
      expect(createHash('sha256').update(JSON.stringify(text)).digest('hex'), file).toBe(approvedSourceChanges[file] ?? expected);
    }
  });

  it('keeps optional branches out of the core next action and exposes a concrete start for every path', () => {
    const frontend = roadmapCatalog.find(path => path.slug === 'frontend');
    expect(nextCoreItem(frontend.steps, 'react-advanced').id).toBe('production-deployment');
    expect(nextCoreItem(frontend.steps, 'missing')).toBeNull();
    expect(nextCoreItem(frontend.steps, 'production-deployment')).toBeNull();
    for (const path of roadmapCatalog) {
      const group = path.steps[0].groups.find(group => group.depth !== 'optional');
      expect(path.guidance.start).toBe(`${path.steps[0].id}/${group.id}`);
      expect(group.activity.instructions.length).toBeGreaterThanOrEqual(2);
      expect(path.guidance.audience.length).toBeGreaterThan(15);
    }
    const java = roadmapCatalog.find(path => path.slug === 'java-spring');
    expect(java.steps.findIndex(step => step.id === 'build-tools-junit')).toBeLessThan(java.steps.findIndex(step => step.id === 'spring-core-boot'));
    expect(java.steps.at(-1).id).toBe('java-concurrency-basics');
  });
});
