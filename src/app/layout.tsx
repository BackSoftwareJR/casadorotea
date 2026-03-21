import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactSticky } from "@/components/contact-sticky";
import { SchemaOrg } from "@/components/schema-org";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-signature",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Villa Dorotea | Casa Famiglia per Anziani a Carignano (TO)",
  description:
    "Casa Famiglia per anziani a Carignano (TO). Un luogo dove nulla è forzato e ogni bisogno è ascoltato. Massimo 6 ospiti, assistenza 24/7, ambiente barocco e familiare.",
  keywords: [
    "casa famiglia anziani",
    "Carignano",
    "Torino",
    "residenza anziani",
    "Villa Dorotea",
    "assistenza anziani",
    "Parco del Po",
  ],
  authors: [{ name: "Villa Dorotea" }],
  openGraph: {
    title: "Villa Dorotea | Casa Famiglia per Anziani a Carignano (TO)",
    description:
      "Un rifugio accogliente nel cuore di un antico borgo medievale. Dedicato ad anziani autosufficienti che desiderano vivere in un contesto familiare e protetto.",
    locale: "it_IT",
    type: "website",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://villadorotea.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable} ${greatVibes.variable}`}>
      <head>
        <SchemaOrg />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17668081350"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17668081350');
          `}
        </Script>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ContactSticky />
      </body>
    </html>
  );
}
