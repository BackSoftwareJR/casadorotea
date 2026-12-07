import type { Metadata } from "next";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactSticky } from "@/components/contact-sticky";
import { SchemaOrg } from "@/components/schema-org";
import { MotionProvider } from "@/components/motion-provider";
import { UtmPersist } from "@/components/utm-persist";
import { TrackClicks } from "@/components/track-clicks";
import { CookieConsent } from "@/components/cookie-consent";
import { rootMetadata } from "@/lib/site";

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

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable} ${greatVibes.variable}`}>
      <body>
        <a
          href="#contenuto"
          className="absolute left-4 top-4 z-[80] -translate-y-24 rounded-full bg-white px-4 py-3 text-base font-medium text-charcoal shadow focus:translate-y-0"
        >
          Vai al contenuto
        </a>
        <MotionProvider>
          <UtmPersist />
          <TrackClicks />
          <SchemaOrg />
          <Header />
          <main id="contenuto" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <ContactSticky />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
