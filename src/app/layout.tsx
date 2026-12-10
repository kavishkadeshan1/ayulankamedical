import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { ScrollToTopOnRoute } from "@/components/scroll-to-top-on-route";
import { Snowfall } from "@/components/snowfall";
import GradualBlur from "@/components/gradual-blur";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/content/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} | Doctor-led Ayurveda in Sri Lanka`,
    template: `%s | ${site.name}`,
  },
  description: site.shortDescription,
  applicationName: site.legalName,
  category: "Health",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: site.legalName,
    url: site.url,
    title: `${site.legalName} | Doctor-led Ayurveda in Sri Lanka`,
    description: site.shortDescription,
    images: [
      {
        url: "/images/og-ayulanka.jpg",
        width: 1200,
        height: 630,
        alt: "Ayu Lanka Ayurveda Hospital & Wellness Centre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.legalName} | Doctor-led Ayurveda in Sri Lanka`,
    description: site.shortDescription,
    images: ["/images/og-ayulanka.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png" }],
  },
  formatDetection: { telephone: true },
  other: {
    "theme-color": "#173F35",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173F35",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-LK"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${fraunces.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-sand text-ink antialiased"
      >
        <ScrollToTopOnRoute />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Snowfall />
        <SiteHeader />
        <main id="main" className="min-h-[75dvh]">
          {children}
        </main>
        <SiteFooter />
        <GradualBlur
          position="bottom"
          target="page"
          height="5.5rem"
          strength={1.8}
          layers={8}
          curve="bezier"
          exponential
          autoHide
          zIndex={30}
        />
        <MobileCta />
      </body>
    </html>
  );
}
