import { test, expect } from "@playwright/test";

const header = page => page.getByRole("navigation", { name: "Main navigation", exact: true });

test("desktop menus toggle, close, restore focus and keep the page still", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = header(page);
  const dsa = nav.getByRole("button", { name: "DSA", exact: true });
  const before = await nav.getByRole("link", { name: "PrepStack home" }).boundingBox();
  await dsa.click();
  await expect(page.locator("#navigation-desktop-dsa")).toBeVisible();
  const after = await nav.getByRole("link", { name: "PrepStack home" }).boundingBox();
  expect(after.x).toBe(before.x);
  await dsa.click();
  await expect(dsa).toHaveAttribute("aria-expanded", "false");
  await dsa.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: /DSA Thinking/ })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dsa).toBeFocused();
  await dsa.click();
  await nav.getByRole("button", { name: "Learn", exact: true }).click();
  await expect(dsa).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#navigation-desktop-learn")).toBeVisible();
  await page.mouse.click(1400, 700);
  await expect(nav.getByRole("button", { name: "Learn", exact: true })).toHaveAttribute("aria-expanded", "false");
  await nav.getByRole("button", { name: "Practice", exact: true }).click();
  const upcoming = nav.getByRole("region", { name: "Upcoming in Practice" });
  await expect(upcoming).toContainText("DebugLab");
  for (const route of ['/dsa/practice', '/sql/practice', '/lld/practice', '/backend/practice']) {
    await expect(nav.locator(`a[href="${route}"]`)).toBeVisible();
  }
  await expect(upcoming.getByRole("link")).toHaveCount(0);
  await expect(upcoming.getByRole("button")).toHaveCount(0);
});

test("Thinking is reachable through header, footer and search; history and active states agree", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = header(page);
  await nav.getByRole("button", { name: "DSA", exact: true }).click();
  await nav.getByRole("link", { name: /DSA Thinking/ }).click();
  await expect(page).toHaveURL(/\/dsa\/thinking$/);
  await expect(nav.getByRole("button", { name: "DSA", exact: true })).toHaveAttribute("aria-expanded", "false");
  await nav.getByRole("button", { name: "DSA", exact: true }).click();
  await expect(nav.getByRole("link", { name: /DSA Thinking/ })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: /DSA Sheets/ })).not.toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page).toHaveURL(/\/dsa\/thinking$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.locator("footer").getByRole("link", { name: /DSA Thinking/ }).click();
  await expect(page).toHaveURL(/\/dsa\/thinking$/);
  // Intercept the existing semantic search; this navigation check makes no provider calls.
  await page.route("**/api/knowledge/**", route => route.fulfill({ json: { data: { results: [] } } }));
  await nav.getByRole("button", { name: /Search pages/ }).click();
  const dialog = page.getByRole("dialog", { name: "Jump to a page" });
  await dialog.getByRole("combobox").fill("patterns");
  await expect(dialog.getByRole("option", { name: "DSA Thinking" })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(dialog).not.toBeVisible();
});

for (const width of [320, 390, 768, 1024]) {
  test(`mobile/tablet navigation works at ${width}px including second-tap close`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 720 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/");
    const nav = header(page);
    const toggle = nav.getByRole("button", { name: "Toggle Navigation Menu" });
    await toggle.tap();
    const dsa = nav.getByRole("button", { name: "DSA", exact: true });
    await dsa.tap();
    await expect(page.locator("#navigation-mobile-dsa")).toBeVisible();
    await dsa.tap();
    await expect(dsa).toHaveAttribute("aria-expanded", "false");
    await nav.getByRole("button", { name: "Learn", exact: true }).tap();
    await expect(page.locator("#navigation-mobile-learn").getByText("LLD & Machine Coding", { exact: true })).toBeVisible();
    const menu = page.locator("#navbar-mobile");
    expect(await menu.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await nav.getByRole("link", { name: "Roadmaps", exact: true }).tap();
    await expect(page).toHaveURL(/\/roadmaps$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await context.close();
  });
}

test("protected menu links preserve sign-in return, dashboard stays directly reachable after login", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/");
  await header(page).getByRole("button", { name: "Career", exact: true }).click();
  await header(page).getByRole("link", { name: "Resume Guide", exact: true }).click();
  await expect(page).toHaveURL(url => url.pathname === "/login" && url.searchParams.get("returnTo") === "/resume");
  const suffix = String(Date.now());
  const email = `nav_${suffix}@example.com`;
  const response = await page.request.post("http://localhost:3100/api/auth/register", {
    data: { username: `nav_${suffix}`, email, password: "Passw0rdX" },
  });
  expect(response.status()).toBe(201);
  await page.context().clearCookies();
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("Passw0rdX");
  await page.getByRole("button", { name: "Log In to PrepStack" }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(header(page).getByRole("link", { name: "Dashboard", exact: true })).toBeVisible();
  await header(page).getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await header(page).getByRole("button", { name: "Account navigation" }).click();
  await expect(header(page).getByRole("link", { name: "Profile", exact: true })).toBeVisible();
});

for (const width of [390, 1440]) {
  test(`phase four: Escape belongs to search over navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const nav = header(page);
    if (width < 1280) await nav.getByRole("button", { name: "Toggle Navigation Menu" }).click();
    const dsa = nav.getByRole("button", { name: "DSA", exact: true });
    await dsa.click();
    const thinking = nav.getByRole("link", { name: /DSA Thinking/ });
    await thinking.focus();
    await page.keyboard.press("Control+k");
    const search = page.getByRole("dialog", { name: "Jump to a page" });
    await expect(search.getByRole("combobox")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(search).not.toBeVisible();
    await expect(thinking).toBeFocused();
    await expect(dsa).toHaveAttribute("aria-expanded", "true");
  });
}

test("phase four: tabbing out of mobile navigation closes it without trapping focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = header(page);
  const toggle = nav.getByRole("button", { name: "Toggle Navigation Menu" });
  await toggle.click();
  await nav.getByRole("link", { name: "Get Started Free" }).focus();
  await page.keyboard.press("Tab");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(await nav.evaluate(element => element.contains(document.activeElement))).toBe(false);
});

test("phase four: short viewports, scrolling and breakpoint changes keep menus reachable", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 320 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 600));
  const nav = header(page);
  await nav.getByRole("button", { name: "Learn", exact: true }).click();
  const panel = page.locator("#navigation-desktop-learn");
  await expect(panel).toBeVisible();
  await expect.poll(async () => {
    const box = await panel.boundingBox();
    return box.y >= 0 && box.y + box.height <= 320;
  }).toBe(true);
  await panel.getByText("Backend Engineering", { exact: true }).scrollIntoViewIfNeeded();
  await expect(panel.getByText("Backend Engineering", { exact: true })).toBeInViewport();
  await page.setViewportSize({ width: 844, height: 390 });
  const toggle = nav.getByRole("button", { name: "Toggle Navigation Menu" });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await nav.getByRole("button", { name: "Learn", exact: true }).click();
  const drawer = page.locator("#navbar-mobile");
  await drawer.getByRole("link", { name: "Get Started Free" }).scrollIntoViewIfNeeded();
  await expect(drawer.getByRole("link", { name: "Get Started Free" })).toBeInViewport();
  await page.setViewportSize({ width: 1366, height: 768 });
  await expect(drawer).not.toBeVisible();
  await expect(nav.getByRole("button", { name: "Learn", exact: true })).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("phase four: reduced-motion preferences disable navbar movement", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/");
  const nav = header(page);
  await nav.getByRole("button", { name: "Toggle Navigation Menu" }).click();
  const drawer = page.locator("#navbar-mobile");
  // A reduced-motion drawer must not keep changing height across animation frames.
  expect(await drawer.evaluate(async element => {
    const heights = new Set();
    for (let frame = 0; frame < 5; frame++) {
      heights.add(element.style.height);
      await new Promise(requestAnimationFrame);
    }
    return heights.size;
  })).toBe(1);
  await nav.getByRole("button", { name: "DSA", exact: true }).click();
  await expect(page.locator("#navigation-mobile-dsa")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav.getByRole("button", { name: "DSA", exact: true })).toBeFocused();
  await context.close();
});

for (const width of [390, 1280]) {
  test(`phase four: long account names, failed sign-out and successful retry at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const suffix = String(Date.now());
    const response = await page.request.post("http://localhost:3100/api/auth/register", {
      data: { username: `nav_${suffix}`.padEnd(30, "x"), email: `account_${suffix}@example.com`, password: "Passw0rdX" },
    });
    expect(response.status()).toBe(201);
    await page.goto("/profile");
    const nav = header(page);
    const openAccount = async () => {
      const button = nav.getByRole("button", { name: width < 1280 ? "Toggle Navigation Menu" : "Account navigation" });
      if (await button.getAttribute("aria-expanded") !== "true") await button.click();
    };
    await openAccount();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const logoutRoute = "**/api/auth/logout";
    await page.route(logoutRoute, route => route.fulfill({ status: 503, json: { message: "Temporary test outage" } }));
    await nav.getByRole("button", { name: "Sign out", exact: true }).click();
    await expect(page.getByText("Could not confirm sign-out. Check your connection or sign in again, then retry.", { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/\/profile$/);
    await page.unroute(logoutRoute);
    await openAccount();
    await nav.getByRole("button", { name: "Sign out", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(nav.getByRole("button", { name: "Account navigation" })).not.toBeVisible();
    const session = await page.request.get("http://localhost:3100/api/auth/current-user");
    expect(session.status()).toBe(401);
  });
}

test("phase four: all public menu destinations and protected tools keep their access boundaries", async ({ page }) => {
  // This journey cold-loads eight lazy route bundles before checking returnTo.
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1440, height: 900 });
  const nav = header(page);
  const publicLinks = [
    ["DSA", /DSA Sheets/, "/dsa"],
    ["Learn", "CS Notes", "/notes"],
    ["Learn", "Roadmaps", "/roadmaps"],
    ["Career", "Behavioral Prep", "/behavioral"],
  ];
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  for (const [group, name, path] of publicLinks) {
    await page.goto("/");
    await nav.getByRole("button", { name: group, exact: true }).click();
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(url => url.pathname === path);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).not.toHaveText("Page not found.");
  }
  for (const [name, path] of [["Role Analyzer", "/analyzer"], ["Project Ideas", "/ai-projects"], ["Resume Guide", "/resume"]]) {
    await page.goto("/");
    await nav.getByRole("button", { name: "Career", exact: true }).click();
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(url => url.pathname === "/login" && url.searchParams.get("returnTo") === path);
  }
  await page.goto("/analyzer?source=bookmark#requirements");
  await expect(page).toHaveURL(url => url.pathname === "/login" && url.searchParams.get("returnTo") === "/analyzer?source=bookmark#requirements");
  expect(pageErrors).toEqual([]);
});

test("phase four: profile sign-out reaches Home before the protected-route redirect", async ({ page }) => {
  const suffix = String(Date.now());
  const response = await page.request.post("http://localhost:3100/api/auth/register", {
    data: { username: `profile_${suffix}`, email: `profile_${suffix}@example.com`, password: "Passw0rdX" },
  });
  expect(response.status()).toBe(201);
  await page.goto("/profile");
  await page.getByRole("navigation", { name: "Profile sections" }).getByRole("button", { name: "Sign out", exact: true }).click();
  await page.getByRole("button", { name: "Sign Out (This Device)", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  expect((await page.request.get("http://localhost:3100/api/auth/current-user")).status()).toBe(401);
});
