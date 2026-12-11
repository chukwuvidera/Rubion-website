import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader, SkipLink } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ConsentAndAnalytics } from "@/components/analytics/consent-and-analytics";
import { MotionController } from "@/components/motion/motion-controller";
import { EngagementDialog } from "@/components/forms/engagement-dialog";
import { site } from "@/content/site";
import "./globals.css";

/* Typography (Build Prompt §7, owner decision 2026-12-09):
   DM Serif Display for display/H1/H2, DM Sans for body and UI, JetBrains Mono for technical content. */
const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});
const dmSerif = localFont({
  src: [
    { path: "./fonts/dm-serif-display-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});
const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Full-Spectrum ICT Solutions`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_NG", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#6c0d19",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-NG"
      className={`${dmSans.variable} ${dmSerif.variable} ${jetbrains.variable}`}
      // The motion controller adds classes to <html> after hydration.
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <EngagementDialog />
        <ConsentAndAnalytics />
        <MotionController />
      </body>
    </html>
  );
}
