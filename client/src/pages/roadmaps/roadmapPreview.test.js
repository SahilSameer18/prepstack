import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import preview from '../../data/roadmapPreview.json';
import curriculum from '../../../../docs/content/roadmap-curriculum.json';
import baseline from '../../../../docs/content/checks/roadmap-phase80-baseline.json';
import { allPages } from '../../seo/pages';
import { previewFragment, resolvePreviewSelection, topicDefinitions } from './roadmapPreview';

const require = createRequire(import.meta.url);
const { render, target } = require('../../../../server/scripts/export-roadmap-preview.cjs');
const { validate } = require('../../../../docs/content/checks/roadmap-phase81-check.cjs');
const frontend = preview.paths.find(path => path.slug === 'frontend');

describe('unpublished roadmap presentation', () => {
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

  it('preserves all original curriculum, planner, evidence and Knowledge sources', () => {
    // These two presentation files intentionally gain DEV-only entry points in 8.2.
    const presentationFiles = new Set(['client/src/app.routes.jsx', 'client/src/pages/roadmaps/RoadmapDetail.jsx']);
    for (const [file, expected] of Object.entries(baseline.sourceHashes)) {
      if (presentationFiles.has(file)) continue;
      const location = fileURLToPath(new URL(`../../../../${file}`, import.meta.url));
      const text = fs.readFileSync(location, 'utf8').replace(/\r\n/g, '\n');
      expect(createHash('sha256').update(JSON.stringify(text)).digest('hex'), file).toBe(expected);
    }
  });
});
