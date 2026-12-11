import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("rubion-consent", "denied"));
});

test("sections below the fold reveal when scrolled into view", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/motion-ready/);
  const values = page.locator("main ul[data-stagger]").first();
  await expect(values).not.toHaveAttribute("data-in");
  await values.scrollIntoViewIfNeeded();
  await expect(values).toHaveAttribute("data-in", "");
  await expect(values.locator("li").first()).toHaveCSS("opacity", "1");
});

test("content above the fold is never hidden", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("main [data-reveal]").first()).not.toHaveCSS("opacity", "0");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("everything is shown immediately and nothing moves", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/motion-ready/);
    const pending = await page.evaluate(
      () => document.querySelectorAll("[data-reveal]:not([data-in]), [data-stagger]:not([data-in])").length,
    );
    expect(pending).toBe(0);
    await expect(page.locator(".hero-zoom").first()).toHaveCSS("animation-name", "none");
  });
});

test("header hides on scroll down and returns on scroll up", async ({ page, isMobile }) => {
  test.skip(isMobile, "pointer-driven check runs on desktop");
  await page.goto("/");
  const header = page.locator("[data-header]");
  await expect(page.locator("html")).toHaveClass(/motion-ready/); // the scroll listener is attached
  await page.mouse.wheel(0, 1600);
  await expect(header).toHaveAttribute("data-hidden", "");
  await page.mouse.wheel(0, -400);
  await expect(header).not.toHaveAttribute("data-hidden");
});
