import { describe, it, expect } from "vitest";
import { practiceLink, projectLink } from "./roadmapLinks";
import { roadmaps } from '../../data/roadmaps';
import catalog from '../../data/dsaThinkingCatalog.json';
import { findSheetTopic } from '../../utils/sheetTopicLinks';

describe("roadmap step links", () => {
  it("a notes practice entry opens that notes section", () => {
    expect(practiceLink({ kind: "notes", target: "os:os-deadlocks", label: "OS notes: Deadlocks" })).toEqual({ path: "/notes/os/os-deadlocks", label: "OS notes: Deadlocks" });
  });
  it("a sheet practice entry preserves its exact topic", () => {
    expect(practiceLink({ kind: "sheet", target: "blind-75:graph", label: "Graph problems" })).toEqual({ path: "/dsa/blind-75?topic=graph", label: "Graph problems" });
  });
  it('all existing roadmap sheet targets resolve to their actual stable topic IDs', () => {
    const links = roadmaps.flatMap((roadmap) => roadmap.steps.flatMap((step) => step.practice || [])).filter((entry) => entry.kind === 'sheet');
    expect(links).toHaveLength(59);
    for (const entry of links) {
      const [slug, topic] = entry.target.split(':');
      const url = new URL(practiceLink(entry).path, 'https://example.com');
      expect(url.pathname).toBe(`/dsa/${slug}`);
      expect(url.searchParams.get('topic')).toBe(topic);
      expect(findSheetTopic(catalog.sheets.find((sheet) => sheet.slug === slug).topics, topic)).toBeGreaterThanOrEqual(0);
    }
    expect(findSheetTopic(catalog.sheets[0].topics, 'unknown-topic')).toBe(-1);
    expect(findSheetTopic(catalog.sheets[0].topics, null)).toBe(-1);
  });
  it("the mini-project opens the AI generator with the stack filled in, written safely", () => {
    expect(projectLink({ brief: "b", stack: "MERN Stack" })).toBe("/ai-projects?stack=MERN%20Stack");
    expect(projectLink({ brief: "b", stack: "Java / Spring Boot" })).toBe("/ai-projects?stack=Java%20%2F%20Spring%20Boot");
  });
});
