import { describe, expect, it, vi } from "vitest";
import { activeNavigationGroup, DESTINATIONS, isDestinationActive, matchDestinations, NAVIGATION_GROUPS } from "./destinations";

describe("navigation destinations", () => {
  it('finds individual Thinking guides using titles and familiar route aliases without indexing task content', () => {
    expect(matchDestinations('fixed size sliding window')[0].to).toBe('/dsa/thinking/fixed-window');
    expect(matchDestinations('prefix difference')[0].to).toBe('/dsa/thinking/prefix-difference');
    const guides = DESTINATIONS.filter(item => item.to.startsWith('/dsa/thinking/') && !['/dsa/thinking/start', '/dsa/thinking/progress'].includes(item.to));
    expect(guides).toHaveLength(35);
    expect(guides.every(item => Object.keys(item).every(key => ['label', 'to', 'aliases'].includes(key)))).toBe(true);
  });
  it("finds SQL practice and individual exercises through the shared search", () => {
    expect(matchDestinations('SQL practice')[0].to).toBe('/sql/practice');
    expect(matchDestinations('SQL exercise transfer')[0].to).toBe('/sql/practice/transfer-with-rollback');
  });
  it("distinguishes sheet, thinking and practice routes", () => {
    for (const path of ["/dsa/thinking", "/dsa/thinking/fixed-window", "/dsa/practice", "/dsa/practice/task-1"]) {
      expect(isDestinationActive(path, "/dsa")).toBe(false);
      expect(isDestinationActive(path, "/dsa/thinking")).toBe(true);
    }
    expect(isDestinationActive("/dsa/blind-75", "/dsa")).toBe(true);
    expect(isDestinationActive("/roadmaps/backend", "/roadmaps")).toBe(true);
    expect(isDestinationActive("/roadmaps-other", "/roadmaps")).toBe(false);
  });

  it("keeps upcoming modules out of destination search", () => {
    for (const label of ["DebugLab"]) {
      expect(matchDestinations(label)).toEqual([]);
    }
    expect(NAVIGATION_GROUPS.find(group => group.name === "Learn").links.find(link => link.label === "SQL").to).toBe("/sql");
  });

  it("removes retired curriculum entries and exposes the implemented Backend reader", () => {
    const links = NAVIGATION_GROUPS.flatMap(group => group.links);
    expect(links.some(link => link.label === "JavaScript & TypeScript")).toBe(false);
    expect(links.some(link => link.label === "Interview Simulations")).toBe(false);
    const backend = links.find(link => link.label === "Backend Engineering");
    expect(backend.description).toContain("in any language");
    expect(backend.to).toBe("/backend");
    expect(matchDestinations("Backend Engineering")[0].to).toBe("/backend");
    expect(matchDestinations("idempotency")[0].to).toBe("/backend/lessons/idempotency");
    expect(NAVIGATION_GROUPS.find(group => group.name === "Practice").links.filter(link => link.to).map(link => link.to)).toEqual([
      '/dsa/practice', '/sql/practice', '/lld/practice', '/backend/practice',
    ]);
    expect(links.find(link => link.label === "LLD & Machine Coding").to).toBe("/lld");
  });

  it('gives practice routes one top-level owner without changing learning destinations', () => {
    for (const base of ['/dsa/practice', '/sql/practice', '/lld/practice', '/backend/practice']) {
      expect(activeNavigationGroup(base)).toBe('Practice');
      expect(activeNavigationGroup(`${base}/example`)).toBe('Practice');
      const entry = DESTINATIONS.filter(link => link.to === base);
      expect(entry).toHaveLength(1);
      expect(entry[0].description).toBeTruthy();
    }
    expect(activeNavigationGroup('/dsa/thinking/fixed-window')).toBe('DSA');
    expect(activeNavigationGroup('/dsa/blind-75')).toBe('DSA');
    expect(activeNavigationGroup('/sql/learn/query-foundations')).toBe('Learn');
    expect(activeNavigationGroup('/backend/lessons/idempotency')).toBe('Learn');
    expect(activeNavigationGroup('/my-plan')).toBeUndefined();
    expect(activeNavigationGroup('/sql/practice-other')).toBe('Learn');
  });

  it('finds plain-language learning and mixed-practice requests without exposing answers', () => {
    expect(matchDestinations('how to solve problems')[0].to).toBe('/dsa/thinking');
    expect(matchDestinations('pattern recognition')[0].to).toBe('/dsa/thinking');
    expect(matchDestinations('DBMS indexes')[0].to).toBe('/notes');
    expect(matchDestinations('mixed reasoning')[0].to).toBe('/dsa/practice');
    expect(NAVIGATION_GROUPS.find(group => group.name === 'Practice').links.at(-1)).toEqual({ label: 'DebugLab', description: 'Practise finding and fixing bugs' });
  });

  it("keeps current and old project names searchable at the same URL", () => {
    expect(matchDestinations("project ideas")[0].to).toBe("/ai-projects");
    expect(matchDestinations("AI projects")[0].to).toBe("/ai-projects");
    expect(matchDestinations("patterns")[0].to).toBe("/dsa/thinking");
  });

  it("includes approved Thinking and new roadmaps in production navigation/search", async () => {
    vi.stubEnv("DEV", false);
    vi.resetModules();
    try {
      const production = await import("./destinations");
      expect(production.NAVIGATION_GROUPS[0].links[0].to).toBe('/dsa/thinking');
      expect(production.DESTINATIONS.some(link => link.to.startsWith("/dsa/thinking"))).toBe(true);
      expect(production.matchDestinations("patterns")[0].to).toBe('/dsa/thinking');
      expect(production.matchDestinations('Forward Deployed')[0].to).toBe('/roadmaps/forward-deployed-engineering');
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
