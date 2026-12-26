import { describe, expect, it, vi } from "vitest";
import { isDestinationActive, matchDestinations, NAVIGATION_GROUPS } from "./destinations";

describe("navigation destinations", () => {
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
    for (const label of ["DebugLab", "Interview Simulations", "LLD", "Backend Engineering"]) {
      expect(matchDestinations(label)).toEqual([]);
    }
    expect(NAVIGATION_GROUPS.find(group => group.name === "Learn").links.find(link => link.label === "SQL").to).toBeUndefined();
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
