import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { CookieSettingsButton } from "@/components/analytics/consent-and-analytics";
import { CONSENT_KEY } from "@/lib/analytics";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Which cookies and similar technologies the Rubion Technologies website uses, and how to manage your choices.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookies"
      intro="Which cookies and similar technologies this website uses, and how to change your choice."
      sections={[
        {
          heading: "Strictly necessary storage",
          body: (
            <p>
              We store your cookie choice in your browser (<code>{CONSENT_KEY}</code>) so we do not ask again on every
              page. This does not identify you.
            </p>
          ),
        },
        {
          heading: "Analytics",
          body: (
            <p>
              With your consent, we use Google Tag Manager and Google Analytics 4 to understand how the site is used —
              for example which pages are visited and which forms are submitted. These tools load only after you select
              “Accept analytics”. [Cookie names and durations to be listed once the analytics configuration is final.]
            </p>
          ),
        },
        {
          heading: "Embedded content",
          body: <p>[Map and video embeds, if used, and the cookies their providers may set.]</p>,
        },
        {
          heading: "Changing your choice",
          body: (
            <div>
              <p>You can change your choice at any time.</p>
              <CookieSettingsButton className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-2 no-underline" })} />
            </div>
          ),
        },
      ]}
    />
  );
}
