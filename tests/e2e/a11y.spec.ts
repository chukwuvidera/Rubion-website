import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/** PRD §5.1 / C2: WCAG 2.1 AA, zero critical or serious axe violations. */
test.use({ reducedMotion: "reduce" }); // check final, fully revealed states

for (const path of [...routes, "/case-studies/placeholder-financial-services-security", "/insights/placeholder-insight-one", "/training/placeholder-professional-ict-course", "/careers/placeholder-open-role", "/products/placeholder-platform"]) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path);
    // Dismiss the cookie banner so it does not overlap content being checked.
    const reject = page.getByRole("button", { name: "Reject analytics cookies" });
    if (await reject.isVisible().catch(() => false)) await reject.click();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const blocking = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    expect(
      blocking.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`),
    ).toEqual([]);
  });
}
