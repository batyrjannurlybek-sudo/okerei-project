import { site } from "@/lib/site";
import { faqs } from "@/data/content";
import { branches } from "@/data/branches";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phonePrimary,
    image: `${site.url}/logo-okerei.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressCountry: "KZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewsCount,
      bestRating: 5,
    },
    sameAs: [site.instagramHref],
    department: branches.map((b) => ({
        "@type": "EducationalOrganization",
        name: `${site.name} — ${b.name}`,
        telephone: b.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: b.address,
          addressLocality: site.city,
          addressCountry: "KZ",
        },
        url: b.mapHref,
      })),
  };
  return <JsonLd data={data} />;
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <JsonLd data={data} />;
}
