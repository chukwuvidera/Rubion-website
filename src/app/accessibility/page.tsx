import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "Rubion Technologies’ commitment to an accessible website that meets WCAG 2.1 AA, and how to report a problem.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      path="/accessibility"
      intro="We want everyone to be able to use this website, including people who use assistive technology."
      sections={[
        {
          heading: "Our standard",
          body: (
            <p>
              This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. It
              uses semantic HTML, works with a keyboard, provides visible focus indicators and text alternatives,
              meets colour-contrast requirements and respects your device’s reduced-motion setting.
            </p>
          ),
        },
        {
          heading: "How we test",
          body: (
            <p>
              Every release is checked with automated accessibility testing (axe-core), and key journeys are tested
              with a keyboard. [Add manual screen-reader testing results and dates once completed.]
            </p>
          ),
        },
        {
          heading: "Known limitations",
          body: <p>[List any known issues and the date they are expected to be fixed.]</p>,
        },
        {
          heading: "Reporting a problem",
          body: (
            <p>
              If you find something on this website difficult to use, please tell us. Include the page address and a
              short description of the problem, and we will do our best to help and to fix it.
            </p>
          ),
        },
      ]}
    />
  );
}
