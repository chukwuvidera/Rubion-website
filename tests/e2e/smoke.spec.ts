import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test.describe("every page", () => {
  for (const path of routes) {
    test(`${path} renders with one H1, a title and a canonical link`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Rubion Technologies/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator("main#main")).toBeVisible();
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("can’t find");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /studio");
  const sitemap = await request.get("/sitemap.xml");
  const xml = await sitemap.text();
  expect(xml).toContain("/solutions/cybersecurity-cloud");
  expect(xml).not.toContain("placeholder-"); // placeholder pages are never submitted for indexing
});
