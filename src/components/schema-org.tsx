import { JsonLd } from "@/components/json-ld";
import { ADDRESS, EMAIL, GEO, PHONE_E164, SITE_NAME, SITE_URL, VISIT_HOURS, ZONES } from "@/lib/site";
import { iconImage, ogImage } from "@/lib/photos";

/**
 * LocalBusiness + Residence.
 * Non usiamo NursingHome: Villa Dorotea non è una RSA né una struttura sanitaria.
 * Schema.org non ha un tipo "ResidentialCare": Residence è il tipo più vicino
 * a una casa di abitazione, affiancato a LocalBusiness per la scheda locale.
 */
export function SchemaOrg() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "Residence"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Casa famiglia Villa Dorotea",
        description:
          `Casa famiglia per anziani autosufficienti a Carignano (TO), cintura sud di Torino. Massimo 6 ospiti. Non è una RSA né una struttura sanitaria. Personale della casa presente giorno e notte. ${VISIT_HOURS}`,
        url: SITE_URL,
        telephone: PHONE_E164,
        email: EMAIL,
        image: `${SITE_URL}${ogImage.src}`,
        logo: `${SITE_URL}${iconImage.src}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS.street,
          addressLocality: ADDRESS.city,
          addressRegion: ADDRESS.region,
          postalCode: ADDRESS.postalCode,
          addressCountry: ADDRESS.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: GEO.lat,
          longitude: GEO.lng,
        },
        hasMap: `https://www.openstreetmap.org/?mlat=${GEO.lat}&mlon=${GEO.lng}#map=17/${GEO.lat}/${GEO.lng}`,
        areaServed: ZONES.map((name) => ({ "@type": "City", name })),
        vatID: "IT13310110013",
        identifier: "REA TO-1353997",
        slogan: "Il calore di una vera casa.",
        knowsAbout: "Casa famiglia per anziani autosufficienti",
      }}
    />
  );
}
