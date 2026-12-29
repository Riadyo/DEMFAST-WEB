import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Condensed } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { company } from "@/lib/content";
import "./globals.css";

const body = Sofia_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const display = Sofia_Sans_Condensed({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

const description =
  "Entreprise de déménagement à Alger. Déménagement national et international, transfert d’entreprises et manutention. Devis gratuit, 7 jours sur 7.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "DEMFAST, entreprise de déménagement en Algérie",
    template: "%s | DEMFAST",
  },
  description,
  openGraph: {
    siteName: company.name,
    locale: "fr_DZ",
    type: "website",
    images: [{ url: "/images/album/019.jpg", width: 1182, height: 886, alt: "Camion DEMFAST" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2A3890" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: company.name,
  url: company.url,
  image: `${company.url}/images/album/019.jpg`,
  telephone: "+213560934343",
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: company.city,
    addressCountry: "DZ",
  },
  sameAs: [company.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${body.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
