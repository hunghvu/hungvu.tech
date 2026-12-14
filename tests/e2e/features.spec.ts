import { expect, test } from "@playwright/test";

test.describe("Extended UI & SEO Features", () => {
  test("404 Page mounts correctly on broken routes", async ({ page }) => {
    // Navigate to a guaranteed broken route
    const response = await page.goto("/does-not-exist-error-route");
    // Ensure the server accurately responds with 404 status
    expect(response?.status()).toBe(404);

    // Ensure the 404 layout mounts (assuming default H1 "404" or similar)
    const titleText = await page.textContent("h1");
    expect(titleText).toContain("404");
  });

  test("Theme Toggle successfully flips data-theme attribute", async ({ page }) => {
    await page.goto("/");

    // Get the HTML element to check the `data-theme` attribute
    const html = page.locator("html");

    // Wait for the theme toggle script
    await page.waitForLoadState("networkidle");
    const themeToggleLabel = page.locator("label:has(input[data-theme-toggle])").first();

    // Check initial state
    const initialTheme = (await html.getAttribute("data-theme")) ?? "";

    // Click the toggle button
    await themeToggleLabel.click();

    // LocalStorage should update, and the html tag should flip to the opposite
    await expect(html).not.toHaveAttribute("data-theme", initialTheme);

    // The choice persists and the toggle reflects it after a reload
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("input[data-theme-toggle]")).toBeChecked();
  });

  test("Search modal returns results", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open search" }).click();
    await page.getByRole("searchbox").fill("harvester");
    await expect(page.locator("pagefind-results a").first()).toBeVisible();
  });

  test("Code blocks have line numbers and a working copy button", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/3-ways-to-host-a-single-page-application-on-google-app-engine/");
    await expect(page.locator("code[data-line-numbers]").first()).toBeVisible();
    await page.getByRole("button", { name: "Copy code" }).first().click();
    await expect(page.getByRole("button", { name: "Copy code" }).first()).toHaveText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).not.toBe("");
  });

  test("Only posts carry publish dates in structured data", async ({ page }) => {
    const readJsonLd = async (url: string) => {
      await page.goto(url);
      const json = await page.locator('script[type="application/ld+json"]').textContent();
      return JSON.parse(json ?? "")[0];
    };

    const home = await readJsonLd("/");
    expect(home).not.toHaveProperty("datePublished");
    expect(home).not.toHaveProperty("dateModified");

    const post = await readJsonLd("/security-and-privacy-with-open-source-is-it-a-fallacy/");
    expect(Date.parse(post.datePublished)).not.toBeNaN();
    expect(Date.parse(post.dateModified)).not.toBeNaN();
  });

  test("Long headings do not make a post scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(
      "/brainstorm-a-deployment-process-from-github-to-google-app-engine-and-cloud-sql-part-1/",
    );
    await expect(page.getByText("Table of Contents")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("YouTube links render as embeds", async ({ page }) => {
    await page.goto("/security-and-privacy-with-open-source-is-it-a-fallacy/");
    await expect(page.locator("lite-youtube")).toHaveCount(1);
  });

  test("RSS Feed Endpoint returns valid XML content", async ({ page }) => {
    const response = await page.goto("/rss.xml");

    // Endpoints must return 200 OK
    expect(response?.status()).toBe(200);

    // Must return actual XML content
    const content = await response?.text();
    expect(content).toContain("<?xml");
    expect(content).toContain("<rss");
  });

  test("Sitemap Index returns valid XML content", async ({ page }) => {
    const response = await page.goto("/sitemap-index.xml");

    // Endpoints must return 200 OK
    expect(response?.status()).toBe(200);

    // Must return actual XML content
    const content = await response?.text();
    expect(content).toContain("<?xml");
    expect(content).toContain("sitemapindex");
  });
});
