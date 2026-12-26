// Run after the production build. Serve only local files and block external/API calls.
import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium } from "@playwright/test";

const server = await preview({
  configFile: false,
  preview: { host: "localhost", port: 5176, strictPort: true },
});
let browser;

try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.pathname.includes("/api/knowledge/search")) {
      return route.fulfill({ json: { data: { results: [] } } });
    }
    if (url.pathname.startsWith("/api/")) {
      return route.fulfill({ status: 401, json: { message: "Not signed in" } });
    }
    return url.origin === "http://localhost:5176" ? route.continue() : route.abort();
  });

  await page.goto("http://localhost:5176/");
  const nav = page.getByRole("navigation", { name: "Main navigation", exact: true });
  await nav.getByRole("button", { name: "DSA", exact: true }).click();
  const panel = page.locator("#navigation-desktop-dsa");
  assert.equal(await panel.getByRole("link", { name: /DSA Thinking/ }).count(), 0);
  await panel.getByRole("region", { name: "Upcoming in DSA" }).getByText("DSA Thinking", { exact: true }).waitFor();
  assert.equal(await page.locator("footer").getByRole("link", { name: /DSA Thinking/ }).count(), 0);
  await page.keyboard.press("Escape");

  await nav.getByRole("button", { name: /Search pages/ }).click();
  const search = page.getByRole("dialog", { name: "Jump to a page" });
  for (const query of ["patterns", "thinking", "DebugLab", "Interview Simulations", "LLD"]) {
    await search.getByRole("combobox").fill(query);
    assert.equal(await search.getByRole("option").count(), 0, `${query} must not expose an unreleased destination`);
  }
  await search.getByRole("combobox").fill("AI projects");
  await search.getByRole("option", { name: "Project Ideas" }).waitFor();
  await page.keyboard.press("Escape");

  const previewPaths = ["/dsa/thinking", "/dsa/thinking/fixed-window", "/dsa/practice", "/roadmaps/preview",
    "/dsa/thinking?area=arrays", "/dsa/thinking/fixed-window?area=strings#subpattern-fixed-anagram"];
  for (const path of previewPaths) {
    await page.goto("http://localhost:5176" + path);
    await page.getByRole("combobox", { name: "Jump to a page", exact: true }).waitFor();
    assert.equal((await page.locator("h1").textContent()).trim(), "Page not found.");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:5176/");
  await nav.getByRole("button", { name: "Toggle Navigation Menu" }).click();
  await nav.getByRole("button", { name: "DSA", exact: true }).click();
  await page.locator("#navigation-mobile-dsa").getByRole("region", { name: "Upcoming in DSA" }).waitFor();
  assert.equal(await nav.getByRole("link", { name: /DSA Thinking/ }).count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.deepEqual(errors, []);
  console.log(`Production navigation: desktop/mobile Upcoming, search aliases/exclusions and ${previewPaths.length} direct preview-route gates passed; no page errors.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
