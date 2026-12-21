import { test, expect } from "@playwright/test";

const API = "http://localhost:3100";

async function signUp(page, label) {
  const suffix = String(Date.now()) + Math.floor(Math.random() * 1000);
  const username = `${label}_${suffix}`;
  const account = await page.request.post(API + "/api/auth/register", {
    data: { username, email: suffix + "@example.com", password: "Passw0rdX" },
  });
  expect(account.status()).toBe(201);
  return username;
}

test("the home page leads with the study plan and says what it does", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("link", { name: /Build my study plan/ }).first();
  await expect(hero).toHaveAttribute("href", "/my-plan?weeks=8");
  await expect(page.getByRole("heading", { name: "Three steps. Then just show up." })).toBeVisible();
  await expect(page.getByText("It shows what fits before your deadline, and what does not.")).toBeVisible();
  // two hero links only: the plan, and the account (signed out) or the dashboard (signed in)
  await expect(hero.locator("xpath=..").getByRole("link")).toHaveCount(2);
  await expect(hero.locator("xpath=..").getByRole("link").nth(1)).toContainText("Create account");
  // the weeks choice changes the picture and is carried into the planner
  await page.getByRole("button", { name: "12 weeks" }).click();
  await expect(page.getByText(/12 weeks is 60 study days/)).toBeVisible();
  await expect(hero).toHaveAttribute("href", "/my-plan?weeks=12");
  await hero.click();
  await expect(page).toHaveURL(/\/my-plan\?weeks=12/);
});

test("login shows one field focus outline and keeps the password toggle keyboard accessible", async ({ page }) => {
  await page.goto("/login");
  const password = page.getByLabel("Password", { exact: true });
  const wrapper = password.locator("..");
  const idleBorder = await wrapper.evaluate((field) => getComputedStyle(field).borderTopColor);
  await page.getByLabel("Email address").focus();
  await page.keyboard.press("Tab");
  await expect(password).toBeFocused();
  await expect(password).toHaveCSS("outline-style", "none");
  await expect(wrapper).not.toHaveCSS("border-top-color", idleBorder);

  await page.keyboard.press("Tab");
  const toggle = page.getByRole("button", { name: "Show password" });
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(password).toHaveAttribute("type", "text");
});

test("a wrong current password stays in the form and sends one request", async ({ page }) => {
  await signUp(page, "password");
  await page.goto("/profile");
  await page.getByRole("button", { name: "Security", exact: true }).click();
  await page.getByRole("button", { name: "Change Password", exact: true }).click();
  await page.getByPlaceholder("Enter current password to verify").fill("WrongPass1");
  await page.getByPlaceholder("Min 8 characters").fill("Replacement1");
  await page.getByPlaceholder("Confirm new password").fill("Replacement1");
  const calls = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path === "/api/user/change-password" || path === "/api/auth/refresh") calls.push(path);
  });
  await page.getByRole("button", { name: "Verify & Update Password" }).click();
  await expect(page.getByText("Incorrect current password", { exact: true })).toBeVisible();
  expect(calls).toEqual(["/api/user/change-password"]);
});

test("an email confirmation link stays out of the login query and returns to the verification form", async ({ page }) => {
  const email = `verify_${Date.now()}@example.com`;
  const signup = await page.request.post(API + "/api/auth/register", {
    data: { username: `verify_${Date.now()}`, email, password: "Passw0rdX" },
  });
  expect(signup.status()).toBe(201);
  await page.context().clearCookies();
  const fragment = "#verify-email=" + "a".repeat(64);
  await page.goto("/profile" + fragment);
  await expect(page).toHaveURL((url) => url.pathname === "/login" && url.searchParams.get("returnTo") === "/profile" && url.hash === fragment);
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("Passw0rdX");
  await page.getByRole("button", { name: "Log In to PrepStack" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/profile" && url.hash === fragment);
  await expect(page.getByRole("button", { name: "Verify this email address" })).toBeVisible();
});

test("a Google-only user confirms the action before adding a password", async ({ page }) => {
  const account = { email: `confirm_${Date.now()}@gmail.com`, sub: `fixture-${Date.now()}`, name: "Auth Browser" };
  const login = await page.request.post(API + "/api/auth/google", {
    data: { idToken: JSON.stringify({ ...account, email_verified: true }) },
  });
  expect(login.ok()).toBe(true);
  // The browser exercises the real challenge endpoint while the provider is mocked locally.
  await page.route("https://accounts.google.com/gsi/client", (route) => route.fulfill({
    contentType: "application/javascript",
    body: `let settings;
      window.google = { accounts: { id: {
        initialize(config) { settings = config; },
        renderButton(element) {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = 'Choose linked Google account';
          button.onclick = () => settings.callback({
            credential: JSON.stringify({ ...${JSON.stringify(account)}, nonce: settings.nonce, email_verified: true })
          });
          element.replaceChildren(button);
        },
        cancel() {}
      } } };`,
  }));
  await page.goto("/profile");
  await page.getByRole("button", { name: "Security", exact: true }).click();
  await page.getByRole("button", { name: "Set Password", exact: true }).click();
  await page.getByPlaceholder("Min 8 characters").fill("BrowserReplacement1");
  await page.getByPlaceholder("Confirm new password").fill("BrowserReplacement1");
  const save = page.getByRole("button", { name: "Set Password", exact: true });
  await expect(save).toBeDisabled();
  await page.getByRole("button", { name: "Confirm with Google", exact: true }).click();
  await page.getByRole("button", { name: "Choose linked Google account" }).click();
  await expect(page.getByText("Google account confirmed.")).toBeVisible();
  await save.click();
  await expect(page.getByRole("button", { name: "Change Password", exact: true })).toBeVisible();
});

for (const destination of ["/dashboard", "/my-plan?weeks=9"]) {
  test(`signup returns to ${destination}`, async ({ page }) => {
    if (destination === "/dashboard") {
      await page.goto("/");
      await expect(page.getByRole('link', { name: 'Build my study plan', exact: true }).first()).toBeInViewport();
      await page.screenshot({ path: '../.tmp/ui-polish-home.png' });
      await page.getByRole("link", { name: /^Create account/ }).first().click();
    } else {
      await page.goto(`/register?returnTo=${encodeURIComponent(destination)}`);
    }

    const suffix = String(Date.now());
    await page.getByLabel("Username").fill(`signup_${suffix}`);
    await page.getByLabel("Email address").fill(`signup_${suffix}@example.com`);
    await page.getByLabel("Password", { exact: true }).fill("Passw0rdX");
    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL((url) => url.pathname + url.search === destination);
    if (destination === "/dashboard") await expect(page.getByTestId("first-step")).toBeVisible();
  });
}

test("a new user sees a welcome, one next step, and guidance on an empty DSA tab", async ({ page }) => {
  const username = await signUp(page, "fresh");
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(`Welcome, ${username}`);
  await expect(page.getByRole("heading", { level: 1 })).not.toContainText("Welcome back");
  const next = page.getByTestId("first-step");
  await expect(next).toContainText("Build your study plan");
  await expect(page.getByTestId("dsa-empty-hint")).toContainText("You have not solved anything yet.");
  await expect(page.getByRole("alert")).toHaveCount(0);

  await page.getByRole("tab", { name: /My plan/ }).click();
  await expect(next.getByRole("link", { name: "Build my plan" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Study plan tabs" })).toHaveCount(0);
  await page.getByRole("button", { name: "Plan history" }).click();
  await expect(page.getByRole("region", { name: "Plan history" })).toBeVisible();
  await page.getByRole("button", { name: "Back to My plan" }).click();
  await expect(next).toBeVisible();

  await page.goto("/dashboard");
  await next.getByRole("link", { name: "Build my plan" }).click();
  await expect(page).toHaveURL(/\/my-plan$/);
});

test("once someone has a plan, the next-step card and the welcome message are gone", async ({ page }) => {
  await signUp(page, "planned");
  const made = await page.request.post(API + "/api/plan", {
    data: { goalType: "placements", style: "one-topic", weeks: 4, weekdayHours: 4, weekendHours: 4, restDay: null, sheetSlug: "blind-75", subjects: ["os"] },
  });
  expect(made.status()).toBe(201);
  await page.goto("/dashboard?tab=dsa");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome back");
  await expect(page.getByTestId("first-step")).toHaveCount(0);
});

test("a returning learner sees their DSA progress, then can build a plan from My plan", async ({ page }) => {
  await signUp(page, "returning");
  const sheet = (await (await page.request.get(API + "/api/sheets/blind-75")).json()).data;
  const link = sheet.topics[0].problems[0].link;
  expect((await page.request.post(API + "/api/sheets/blind-75/progress", { data: { problemLink: link } })).status()).toBe(200);
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome back");
  await expect(page.getByRole("heading", { name: "DSA progress" })).toBeVisible();
  await expect(page.getByTestId("first-step")).toHaveCount(0);
  await expect(page.getByTestId("dsa-empty-hint")).toHaveCount(0);
  await page.getByRole("tab", { name: "My plan" }).click();
  await expect(page.getByTestId("first-step")).toBeVisible();
});

test("a failed reports read leaves a neutral greeting and offers retry", async ({ page }) => {
  const username = await signUp(page, "report_retry");
  const reportRoute = /\/api\/analyzer\?limit=50$/;
  await page.route(reportRoute, (route) => route.fulfill({ status: 503, json: { message: "Reports are temporarily unavailable." } }));
  await page.goto("/dashboard?tab=reports");
  await expect(page.getByRole("heading", { name: "Could not load your role reports" })).toBeVisible();
  await expect(page.getByTestId("first-step")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Hi, ${username}`);

  await page.unroute(reportRoute);
  await page.getByRole("button", { name: /retry|try again/i }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Welcome, ${username}`);
});

test("a signed-in person is not sent to log in when the server cannot be reached", async ({ page }) => {
  const username = await signUp(page, "offline");
  const sessionCheck = /\/api\/auth\/current-user$/;
  await page.route(sessionCheck, (route) => route.abort());
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Can't reach the server" })).toBeVisible();
  await expect(page).not.toHaveURL(/\/login/);
  await expect(page.getByRole('link', { name: 'Sign in', exact: true })).toHaveAttribute('href', '/login?returnTo=%2Fdashboard');

  await page.unroute(sessionCheck);
  await page.getByRole("button", { name: /try again/i }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(username);
});

test('small phones keep project choices, dashboard labels and profile controls usable', async ({ page }) => {
  await signUp(page, 'ui_polish');
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/ai-projects');
    const difficulty = page.getByRole('group', { name: 'Difficulty', exact: true });
    await expect(difficulty).toBeVisible();
    for (const level of ['Beginner', 'Intermediate', 'Advanced']) {
      const choice = difficulty.getByRole('button', { name: level, exact: true });
      await expect(choice).toBeVisible();
      expect(await choice.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    }
    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.getByText('Solve one today to start', { exact: true }).evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  }
  await page.goto('/profile');
  const username = page.getByLabel('Username', { exact: true });
  await expect(username).toBeVisible();
  const avatars = page.getByRole('group', { name: 'Preset avatars' });
  const first = avatars.getByRole('button').first();
  await first.click();
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await expect(avatars.locator('[aria-pressed="true"]')).toHaveCount(1);
});

test("the home page and a new user's dashboard fit a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await signUp(page, "phone");
  for (const path of ["/", "/dashboard"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /Build my (study )?plan/ }).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  }
  const nextStep = await page.getByTestId("first-step").boundingBox();
  const tabs = await page.getByRole("tablist", { name: "Dashboard sections" }).boundingBox();
  expect(tabs.y + tabs.height).toBeLessThan(nextStep.y);
  expect(nextStep.y + nextStep.height).toBeLessThan(800);
});
