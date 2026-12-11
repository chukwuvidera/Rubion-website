import { expect, test } from "@playwright/test";

// Store a cookie choice up front so the banner does not cover the forms.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("rubion-consent", "denied"));
});

test.describe("consulting inquiry form", () => {
  test("shows accessible errors when required fields are empty", async ({ page }) => {
    await page.goto("/contact");
    const form = page.locator("#consulting");
    await form.getByRole("button", { name: "Send inquiry" }).click();
    const name = form.getByLabel(/Full name/);
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toBeFocused();
    await expect(form.getByText("This field is required.").first()).toBeVisible();
    await expect(form.getByText(/Please confirm you agree/)).toBeVisible();
  });

  test("submits and shows a confirmation", async ({ page }) => {
    await page.goto("/solutions/cybersecurity-cloud");
    await page.getByRole("main").getByRole("link", { name: "Start a project" }).click();
    const form = page.getByRole("dialog", { name: "Request engagement" });
    await expect(form).toBeVisible();
    await expect(form.getByLabel(/Service of interest/)).toHaveValue("Cybersecurity & Cloud Infrastructure");
    await form.getByLabel(/Full name/).fill("Test Person");
    await form.getByLabel(/Job title/).fill("IT Manager");
    await form.getByLabel(/Organisation/).fill("Example Organisation");
    await form.getByLabel(/Work email/).fill("test@example.com");
    await form.getByLabel(/Phone/).fill("+234 800 000 0000");
    await form.getByLabel(/Project timeline/).selectOption("Within 3 months");
    await form.getByLabel(/How can we help/).fill("We would like to review our cloud security posture.");
    await form.getByRole("checkbox").check();
    await page.waitForTimeout(2600); // the server rejects submissions completed in under 2.5 s
    await form.getByRole("button", { name: "Send inquiry" }).click();
    await expect(form.getByRole("heading", { name: /your inquiry has been sent/ })).toBeFocused();
  });
});

test("Start a Project opens the engagement form in a dialog and closes back to the button", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("main").getByRole("link", { name: "Start a Project" }).first();
  await button.click();
  const dialog = page.getByRole("dialog", { name: "Request engagement" });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/$/); // stays on the page
  await expect(dialog.getByLabel(/Full name/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
});

test("Figma service pages pre-select their service in the engagement form", async ({ page }) => {
  await page.goto("/solutions/managed-it");
  await page.getByRole("main").getByRole("link", { name: "Start a project" }).first().click();
  const form = page.getByRole("dialog", { name: "Request engagement" });
  await expect(form).toBeVisible();
  await expect(form.getByLabel(/Service of interest/)).toHaveValue("Managed IT");
});

test("service pages have no inline inquiry form", async ({ page }) => {
  await page.goto("/solutions/cybersecurity-cloud");
  await expect(page.locator("#inquiry")).toHaveCount(0);
});

test("What's included opens one group at a time", async ({ page }) => {
  await page.goto("/solutions/enterprise-it-consulting");
  const groups = page.locator("details.acc");
  expect(await groups.count()).toBeGreaterThan(1);
  await expect(groups.nth(0)).toHaveAttribute("open", "");
  await groups.nth(1).locator("summary").click();
  await expect(groups.nth(1)).toHaveAttribute("open", "");
  await expect(groups.nth(0)).not.toHaveAttribute("open", "");
  await groups.nth(2).locator("summary").click();
  await expect(groups.nth(2)).toHaveAttribute("open", "");
  await expect(groups.nth(1)).not.toHaveAttribute("open", "");
  expect(await page.locator("details.acc[open]").count()).toBe(1);
});

test("newsletter rejects an invalid email", async ({ page }) => {
  await page.goto("/insights/placeholder-insight-one");
  const signup = page.locator("aside").filter({ has: page.getByRole("heading", { name: "Get new insights by email" }) });
  await signup.getByLabel(/^Email/).fill("not-an-email");
  await signup.getByRole("button", { name: "Subscribe" }).click();
  await expect(signup.getByText(/Enter a valid email address/)).toBeVisible();
});

test("case study filters narrow the list", async ({ page }) => {
  await page.goto("/case-studies");
  await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText("Showing 3 case studies");
  await page.getByLabel("Industry").selectOption({ label: "Education" });
  await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText("Showing 1 case study of 3");
});
