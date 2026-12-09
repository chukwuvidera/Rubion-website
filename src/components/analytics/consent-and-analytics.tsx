"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  OPEN_SETTINGS_EVENT,
  getConsent,
  setConsent,
  type ConsentValue,
} from "@/lib/analytics";
import { Button } from "@/components/ui/button";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Cookie consent banner (PRD §6.4) and consent-gated Google Tag Manager.
 * Nothing is loaded until the visitor accepts; declining is as easy as accepting.
 */
export function ConsentAndAnalytics() {
  const [consent, setLocalConsent] = useState<ConsentValue | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Read the stored choice after hydration (localStorage is unavailable on the server).
    const current = getConsent();
    queueMicrotask(() => {
      setLocalConsent(current);
      setShowBanner(current === null);
    });
    const onChange = (e: Event) => setLocalConsent((e as CustomEvent<ConsentValue>).detail);
    const onOpen = () => setShowBanner(true);
    window.addEventListener(CONSENT_EVENT, onChange);
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onChange);
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
    };
  }, []);

  const choose = (value: ConsentValue) => {
    setConsent(value);
    setShowBanner(false);
  };

  return (
    <>
      {GTM_ID && consent === "granted" ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : null}

      {showBanner ? (
        <section
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card-hover)] ring-1 ring-mist sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <h2 id="cookie-banner-title" className="text-body font-semibold text-obsidian">
            Cookies on this site
          </h2>
          <p className="mt-1.5 text-caption text-charcoal">
            We use essential storage to make this site work. With your permission we would also like to use analytics
            cookies to understand how the site is used and improve it. Read our{" "}
            <Link href="/cookies" className="font-semibold text-ruby underline underline-offset-2">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => choose("granted")}>
              Accept analytics cookies
            </Button>
            <Button size="sm" variant="secondary" onClick={() => choose("denied")}>
              Reject analytics cookies
            </Button>
          </div>
        </section>
      ) : null}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
