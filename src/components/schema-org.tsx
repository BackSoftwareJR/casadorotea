/**
 * Schema.org JSON-LD for LocalBusiness and NursingHome (SEO)
 */
export function SchemaOrg() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "NursingHome"],
    "@id": "https://villadorotea.com/#organization",
    name: "Villa Dorotea",
    description: "Casa Famiglia per anziani a Carignano (TO). Un luogo dove nulla è forzato e ogni bisogno è ascoltato. Massimo 6 ospiti, assistenza 24/7, ambiente barocco e familiare.",
    url: "https://villadorotea.com",
    telephone: "+393792886717",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Carignano",
      addressRegion: "TO",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.9069,
      longitude: 7.6728,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    image: "https://villadorotea.com/og-image.jpg",
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
