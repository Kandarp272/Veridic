import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionProvider } from "@/components/motion-provider";
import { PageTransition } from "@/components/page-transition";
import { absoluteUrl, site } from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const title = `${site.name} - ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "applied AI research lab India",
    "computer vision research Ahmedabad",
    "on-device inference",
    "Indian language speech models",
    "AI for Indian classrooms",
    "Veridic",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} - ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  colorScheme: "light",
  viewportFit: "cover",
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: absoluteUrl("/brand/veridic-mark-ink.png"),
  description: site.description,
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: "IN",
  },
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "SoftwareApplication",
      name: site.product.name,
      applicationCategory: "EducationalApplication",
    },
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") ?? undefined;

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable}`}>
      <head />
      <body className="relative flex min-h-dvh flex-col bg-ink text-fg antialiased selection:bg-accent-soft selection:text-fg">
        <a
          href="#main-content"
          className="sr-only rounded-full bg-accent-deep px-4 py-2 text-sm font-medium text-[#FBF8F1] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100"
        >
          Skip to content
        </a>
        <MotionProvider>
          <PageTransition />
          <SiteHeader />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 pt-[calc(4rem+env(safe-area-inset-top,0px))] focus:outline-none"
          >
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
        <script
          nonce={nonce}
          type="application/ld+json"
          suppressHydrationWarning
          // Static, build-time JSON. No user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
        />
      </body>
    </html>
  );
}
