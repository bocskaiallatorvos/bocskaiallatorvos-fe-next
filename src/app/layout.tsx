import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsentPopup from "@/components/CookieConsent";
import SzechenyiBanner from "@/components/SzechenyiBanner";
import { SITE_NAME, SITE_URL } from "@/lib/cms/config";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  buildMetadata,
} from "@/lib/seo";

const ICON_BASE =
  "https://api.bocskaiallatorvos.hu/wp-content/uploads/2025/10/cropped-bocskai-allategeszsegugyi-centrum-favicon-transparent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_OG_IMAGE,
    path: "/",
  }),
  icons: {
    icon: [
      { url: `${ICON_BASE}-32x32.png`, sizes: "32x32" },
      { url: `${ICON_BASE}-192x192.png`, sizes: "192x192" },
    ],
    apple: `${ICON_BASE}-180x180.png`,
  },
  other: {
    "msapplication-TileImage": `${ICON_BASE}-270x270.png`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: SITE_NAME,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Debreceni út 25",
    addressLocality: "Bocskaikert",
    postalCode: "4241",
    addressCountry: "HU",
  },
  telephone: "+36302390940",
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-H3JP7MM77N";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      {/* suppressHydrationWarning: böngészőbővítmények (pl. ColorZilla) attribútumokat adnak a <body>-hoz */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="min-h-screen bg-white flex flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <CookieConsentPopup />
        <SzechenyiBanner />
        <GoogleAnalytics gaId={GA_ID} />
      </body>
    </html>
  );
}
