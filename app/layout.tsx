import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import "@/lib/env";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { IntroSplash } from "@/components/layout/IntroSplash";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";
import { getAllProducts, getProductNavGroups } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  JsonLd,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/components/seo/JsonLd";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../public/fonts/space-grotesk-latin.woff2",
  variable: "--font-heading",
  display: "swap",
  weight: "500 700",
});

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://mexautomation.in"),
  title: {
    default: "MEX Automation | Intelligent Industrial AI & Automation",
    template: "%s | MEX Automation",
  },
  description:
    "Indian industrial automation & AI company delivering vision AI counting, wireless temperature monitoring (HeatWatch), PLC data logging, energy dashboards, and virtual commissioning.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  authors: [{ name: "MEX Automation Pvt. Ltd." }],
  creator: "MEX Automation",
  publisher: "MEX Automation",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mexautomation.in",
    siteName: "MEX Automation",
    title: "MEX Automation | Intelligent Industrial AI & Automation",
    description:
      "Indian industrial automation & AI company delivering vision AI counting, wireless temperature monitoring (HeatWatch), PLC data logging, energy dashboards, and virtual commissioning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEX Automation | Intelligent Industrial AI & Automation",
    description:
      "Indian industrial automation & AI company delivering vision AI counting, wireless temperature monitoring (HeatWatch), PLC data logging, energy dashboards, and virtual commissioning.",
  },
};

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.enableLightMode
    ? [
        { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
        { media: "(prefers-color-scheme: dark)", color: "#05050A" },
      ]
    : "#05050A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const productGroups = getProductNavGroups();
  const footerProducts = getAllProducts().map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        {nonce && <meta name="csp-nonce" content={nonce} />}
      </head>
      <body className="min-h-screen flex flex-col font-sans text-foreground antialiased selection:bg-brand-blue selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-blue focus:text-white focus:rounded-lg focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-cyan"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme={SITE_CONFIG.enableLightMode ? undefined : "dark"}
          enableSystem={false}
          nonce={nonce}
        >
          <IntroSplash />
          <Header productGroups={productGroups} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer products={footerProducts} />
          <WhatsAppButton />
          <CookieConsentBanner nonce={nonce} />
          <JsonLd data={getOrganizationJsonLd()} nonce={nonce} />
          <JsonLd data={getWebSiteJsonLd()} nonce={nonce} />
        </ThemeProvider>
      </body>
    </html>
  );
}
