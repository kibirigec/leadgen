import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { business } from "@/lib/business";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chris-adventures-jinja.pages.dev"),
  title: {
    default: `${business.name} — Uganda adventures from Jinja`,
    template: `%s · ${business.name}`,
  },
  description:
    "Plan a Uganda adventure from Jinja with Chris Adventures Jinja. Get in touch directly to shape a trip around your dates, interests, and group.",
  keywords: [
    "Jinja tour operator",
    "Uganda safari",
    "Uganda adventure",
    "Jinja tours",
  ],
  openGraph: {
    title: `${business.name} — Uganda adventures from Jinja`,
    description:
      "Plan your next Uganda adventure from Jinja with Chris Adventures Jinja.",
    type: "website",
    locale: "en_UG",
    images: [{ url: "/photos/kazinga-herd-panorama.jpg", width: 1600, height: 757 }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0c1410",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: business.name,
  legalName: business.legalName,
  telephone: business.phoneIntl,
  url: "https://chris-adventures-jinja.pages.dev",
  image: "https://chris-adventures-jinja.pages.dev/photos/kazinga-herd-panorama.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.city,
    addressCountry: "UG",
  },
  geo: { "@type": "GeoCoordinates", latitude: business.lat, longitude: business.lng },
  sameAs: [business.mapsUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
