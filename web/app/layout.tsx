import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://coopsprowindowcleaning.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Coop's Pro Window Cleaning | Eastern GTA & Durham | Chemical-Free Window Cleaning",
  description:
    "Eastern GTA and Durham Region's trusted chemical-free window cleaning service. No ladders, no chemicals — just spotless windows. Serving Pickering, Ajax, Whitby, Oshawa, Uxbridge & more. Call 289-385-6658.",
  keywords: [
    "window cleaning Pickering",
    "window cleaning Ajax",
    "window cleaning Whitby",
    "window cleaning Oshawa",
    "Durham Region window cleaning",
    "Eastern GTA window cleaning",
    "chemical-free window cleaning",
    "pure water window cleaning",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Coop's Pro Window Cleaning | Chemical-Free, Ladder-Free",
    description:
      "Crystal clear windows. Zero chemicals. Zero ladders. Serving the Eastern GTA & Durham Region.",
    url: SITE_URL,
    siteName: "Coop's Pro Window Cleaning",
    images: [{ url: "/images/image2.webp", width: 1200, height: 630 }],
    locale: "en_CA",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Coop's Pro Window Cleaning",
  image: `${SITE_URL}/images/image2.webp`,
  telephone: "+12893856658",
  email: "CoopsProWindowClean@outlook.com",
  url: SITE_URL,
  areaServed: "Eastern Greater Toronto Area and Durham Region, Ontario",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Durham Region",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 44.0187004,
    longitude: -78.826038,
  },
  openingHours: "Mo-Sa 08:00-18:00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${barlow.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
