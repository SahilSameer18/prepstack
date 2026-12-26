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
  await expect(upcoming).toContainText("Interview Simulations");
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
