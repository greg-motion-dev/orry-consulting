import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figtree, Inter } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { CookieSettingsDialog } from "@/components/consent/CookieSettingsDialog";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PortfolioNotice } from "@/components/layout/PortfolioNotice";
import { SITE_IS_INDEXABLE } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Orryana",
    template: "%s | Orryana",
  },
  ...(SITE_IS_INDEXABLE
    ? {}
    : {
        robots: {
          index: false,
          follow: false,
          nocache: true,
          googleBot: { index: false, follow: false, noimageindex: true, "max-snippet": 0 },
        },
      }),
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="de" className={`${inter.variable} ${figtree.variable}`}>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-ink antialiased">
        <MotionProvider>
          <ConsentProvider>
            <CookieBanner />
            <a
              href="#main"
              className="sr-only rounded-full bg-brand-cyan px-5 py-2.5 font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
            >
              Zum Inhalt springen
            </a>
            <PortfolioNotice />
            <SiteHeader />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <SiteFooter />
            <CookieSettingsDialog />
            <GoogleAnalytics />
          </ConsentProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
