import { expect, test } from "@playwright/test";

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test("desktop solutions menu opens, closes with Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop navigation only");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Solutions" });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: /Cybersecurity/ }).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("mobile menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile navigation only");
  await page.addInitScript(() => localStorage.setItem("rubion-consent", "denied"));
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Training", exact: true }).click();
  await expect(page).toHaveURL(/\/training$/);
  await expect(dialog).toBeHidden();
});

test("cookie banner: rejecting hides it and keeps analytics off", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Reject analytics cookies" }).click();
  await expect(page.getByRole("button", { name: "Reject analytics cookies" })).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem("rubion-consent"))).toBe("denied");
  await page.reload();
  await expect(page.getByRole("button", { name: "Reject analytics cookies" })).toBeHidden();
});
