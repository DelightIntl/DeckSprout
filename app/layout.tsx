import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { InterestPrompt } from "@/components/site/InterestPrompt";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header, Footer } from "@/components/site/Chrome";
import { site } from "@/lib/site";
import "./globals.css";

/* Fredoka for headings: round, warm and very legible at large sizes.
   Nunito for reading: rounded too, open and calm in long text. */
const fredoka = Fredoka({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#f8f2ed",
  width: "device-width",
  initialScale: 1,
};

/* The brand card behind every share: the logo on cream, built by scripts/build-brand-assets.py. */
const OG = { url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  appleWebApp: { title: site.name },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [OG],
  },
  twitter: { card: "summary_large_image", images: [OG] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <InterestPrompt />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
