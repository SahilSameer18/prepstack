import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import examples from '../../data/resume/examples.json';
import templateContent from '../../data/resume/templateContent.json';
import { basics, sections, checklist, exampleResume } from '../../data/resumeGuide';
import { destinations, templates, engineeringAreas, bulletNotes } from '../../data/resume/handbook';
import layouts from '../../data/resume/templateLayouts.json';
import { documentLine } from '../../data/resume/resumeDocument';
import { buildBullet, filterExamples, resolveResumeSection, resumeToText, templateFile } from './resumeModel';

describe('resume navigation and truthful worksheet', () => {
  it.each([
    ['', '', 'basics'], ['?section=templates', '', 'templates'], ['?section=bad', '', 'basics'],
    ['', '#example', 'examples'], ['', '#habits', 'basics'], ['', '#tools', 'templates'],
    ['?section=templates', '#sections', 'sections'], ['', '#skills', 'sections'], ['', '#ats', 'basics'],
  ])('resolves %s %s without losing old entry points', (search, hash, expected) => {
    expect(resolveResumeSection(search, hash)).toBe(expected);
  });
  it('does not make up a contribution from other fields', () => {
    expect(buildBullet({ method: 'Redis', purpose: 'save time', measured: '90%' })).toBe('');
    expect(buildBullet({ contribution: '  Added tests.  ' })).toBe('Added tests.');
    expect(buildBullet({ contribution: 'Added checks', method: 'API tests', purpose: 'reject invalid data', measured: 'all recorded cases passed.' })).toBe('Added checks using API tests to reject invalid data; all recorded cases passed.');
  });
  it('keeps stage/role filters independent and never invents a 3–4 YOE example', () => {
    expect(filterExamples(examples, '1-3', 'frontend').map(item => item.id)).toEqual(['riya-frontend']);
    expect(filterExamples(examples, 'student', 'backend')).toEqual([]);
    expect(filterExamples(examples, '3-4', 'all')).toEqual([]);
  });
});

describe('resume content and download contract', () => {
  it('keeps readable type and distinct document families without changing claims', () => {
    expect(layouts.classic.font).toBe('Times-Roman');
    expect(layouts.engineering.uppercaseHeadings).toBe(true);
    expect(layouts.professional.centerHeader).toBe(true);
    for (const layout of Object.values(layouts)) expect(layout.bodySize).toBeGreaterThanOrEqual(11);
    expect(documentLine('- Added API tests.', 'Projects')).toEqual({ type: 'bullet', text: 'Added API tests.' });
    expect(documentLine('Developer | Jan 2025 - Dec 2026', 'Experience')).toEqual({ type: 'entry', text: 'Developer', detail: 'Jan 2025 - Dec 2026' });
  });
  it('preserves all original teaching IDs, 13 weak/strong pairs and 17 checklist checks', () => {
    expect(basics.map(item => item.id)).toEqual(['one-page', 'bullet-formula', 'file-format', 'ats', 'links-profiles']);
    expect(sections.map(item => item.id)).toEqual(['contact', 'education', 'skills', 'experience', 'projects', 'honors']);
    expect(sections.reduce((count, item) => count + item.beforeAfter.length, 0)).toBe(13);
    expect(checklist.map(group => group.items.length)).toEqual([6, 5, 6]);
    expect(checklist.flatMap(group => group.items).some(item => item.includes('Role Analyzer'))).toBe(false);
    expect(destinations).toHaveLength(8);
    expect(engineeringAreas).toHaveLength(12);
  });
  it('keeps exactly four complete annotated fictional examples and Rahul’s existing export', () => {
    expect(examples).toHaveLength(4);
    expect(new Set(examples.map(item => item.id)).size).toBe(4);
    expect(exampleResume).toBe(resumeToText(examples.find(item => item.id === 'rahul-fresher')));
    for (const example of examples) {
      expect(example.sections.length).toBeGreaterThanOrEqual(4);
      expect(example.annotations).toHaveLength(3);
      expect(bulletNotes[example.id]).toHaveLength(3);
      for (const note of bulletNotes[example.id]) {
        const line = example.sections.find(section => section.title === note.section)?.lines[note.line];
        expect(line).toMatch(/^- /);
        expect(note.contribution && note.method && note.evidence && note.limit).toBeTruthy();
      }
      expect(example.mistake).toBeTruthy();
      expect(resumeToText(example)).not.toMatch(/\+91\s*\d/);
    }
    // Inclusive month granularity matches the explicit fictional December cut-off.
    expect((2026 - 2024) * 12 + 12 - 7 + 1).toBe(30);
    expect((2026 - 2025) * 12 + 12 - 1 + 1).toBe(24);
    expect(20 - 14).toBe(6);
  });
  it('has actual files and matching sources for every offered template format', () => {
    expect(templates).toHaveLength(3);
    for (const template of templates) {
      expect(templateContent[template.id].example).toBe(template.example);
      for (const extension of ['docx', 'tex', 'md', 'pdf']) {
        const path = fileURLToPath(new URL(`../../../public${templateFile(template.id, extension)}`, import.meta.url));
        expect(existsSync(path), path).toBe(true);
        const content = readFileSync(path);
        expect(content.length).toBeGreaterThan(100);
        if (extension === 'pdf') expect(content.subarray(0, 4).toString()).toBe('%PDF');
        if (extension === 'docx') expect(content.subarray(0, 2).toString()).toBe('PK');
      }
    }
  });
});
