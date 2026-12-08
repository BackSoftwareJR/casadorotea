import type { Metadata } from "next";
import { iconImage, ogImage } from "@/lib/photos";

export const SITE_URL = "https://casadorotea.com";
export const SITE_NAME = "Villa Dorotea";

export const PHONE_DISPLAY = "+39 379 288 6717";
export const PHONE_E164 = "+393792886717";
export const PHONE_TEL = "tel:+393792886717";

export const EMAIL = "villa.dorotea@hotmail.com";
export const PEC = "villadorotea@legalmail.it";

export const ADDRESS = {
  street: "Corso Vinovo 7",
  postalCode: "10041",
  city: "Carignano",
  province: "TO",
  region: "Piemonte",
  country: "IT",
} as const;

export const ADDRESS_LINE = "Corso Vinovo 7, 10041 Carignano (TO)";

export const VAT = "13310110013";
export const REA = "TO-1353997";

/** Pin già usato dal link Google Maps presente nel sito. */
export const GEO = { lat: 44.91119, lng: 7.67265 } as const;

export const WHATSAPP_TEXT = "Buongiorno, vorrei informazioni su Villa Dorotea.";
export const WHATSAPP_URL = `https://wa.me/393792886717?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

export const CARTA_HREF = "/contatti#carta-dei-servizi";
/** Download servito da Node, senza estensione: Hostinger non consegna i file di public/. */
export const CARTA_PDF_PATH = "/carta-dei-servizi";
export const VISIT_HOURS = "I familiari possono venire dalle 9 alle 18, tranne durante i pasti.";

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Villa Dorotea, Corso Vinovo 7, 10041 Carignano")}`;
export const OSM_LINK = `https://www.openstreetmap.org/?mlat=${GEO.lat}&mlon=${GEO.lng}#map=17/${GEO.lat}/${GEO.lng}`;

export const ZONES = [
  "Carignano",
  "Carmagnola",
  "Vinovo",
  "Piobesi Torinese",
  "La Loggia",
  "Moncalieri",
  "Nichelino",
] as const;

export const NAV = [
  { href: "/casa-famiglia", label: "Casa famiglia" },
  { href: "/ingresso", label: "Ingresso" },
  { href: "/dove-siamo", label: "Dove siamo" },
  { href: "/domande-frequenti", label: "Domande" },
  { href: "/blog", label: "Blog" },
  { href: "/contatti", label: "Contatti" },
] as const;

export const OG_IMAGE = {
  url: ogImage.src,
  width: ogImage.width || 1200,
  height: ogImage.height || 630,
  alt: "Villa Dorotea, casa famiglia per anziani autosufficienti a Carignano",
};

const TITLE_DEFAULT = "Villa Dorotea | Casa famiglia per anziani a Carignano";
const DESCRIPTION_DEFAULT =
  "Casa famiglia per anziani autosufficienti a Carignano, nella cintura sud di Torino. Massimo 6 ospiti. Personale della casa presente giorno e notte.";

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  ogImage,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
  ogImage?: { url: string; alt: string };
}): Metadata {
  const image = ogImage
    ? [{ url: ogImage.url, alt: ogImage.alt }]
    : [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      url: path,
      locale: "it_IT",
      type: "website",
      siteName: SITE_NAME,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      images: [typeof image[0] === "object" && image[0] && "url" in image[0] ? image[0].url : OG_IMAGE.url],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE_DEFAULT,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION_DEFAULT,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  category: "Casa famiglia per anziani",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE_DEFAULT,
    description: DESCRIPTION_DEFAULT,
    url: SITE_URL,
    locale: "it_IT",
    type: "website",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE_DEFAULT,
    description: DESCRIPTION_DEFAULT,
    images: [OG_IMAGE.url],
  },
  icons: { icon: iconImage.src, apple: iconImage.src },
};
