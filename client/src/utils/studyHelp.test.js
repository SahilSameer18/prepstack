import { describe, it, expect } from 'vitest';
import { resolveRelatedHelp } from './studyHelp';

describe('resolveRelatedHelp', () => {
  it('returns direct PrepStack link for catalog notes items (0 API calls)', () => {
    const help = resolveRelatedHelp({
      type: 'notes',
      ref: 'notes:os:os-deadlocks',
      title: 'Deadlocks',
    });
    expect(help.kind).toBe('direct');
    expect(help.to).toBe('/notes/os/os-deadlocks');
  });

  it('returns direct link for roadmap items with stepId', () => {
    const help = resolveRelatedHelp({
      type: 'roadmap',
      ref: 'roadmap:backend',
      stepId: 'database-design',
      title: 'Database Design',
    });
    expect(help.kind).toBe('direct');
    expect(help.to).toBe('/roadmaps/backend#database-design');
  });

  it('returns search fallback for custom student tasks', () => {
    const help = resolveRelatedHelp({
      type: 'custom',
      title: 'Revise ACID isolation levels',
    });
    expect(help).toEqual({ kind: 'search', query: 'Revise ACID isolation levels' });
  });

  it('returns none for DSA items in v1', () => {
    const help = resolveRelatedHelp({
      type: 'dsa',
      link: 'https://leetcode.com/problems/two-sum/',
      title: 'Two Sum',
    });
    expect(help).toEqual({ kind: 'none' });
  });
});
