import { COMPANY, SERVICES, TESTIMONIALS } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site";

export function JsonLd() {
  const siteUrl = getSiteUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${siteUrl}/#business`,
        name: COMPANY.name,
        url: siteUrl,
        image: `${siteUrl}/logo-header.png`,
        logo: `${siteUrl}/logo-header.png`,
        telephone: COMPANY.phone,
        email: COMPANY.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Warner Robins",
          addressRegion: "GA",
          addressCountry: "US",
        },
        areaServed: [
          { "@type": "City", name: "Warner Robins" },
          { "@type": "AdministrativeArea", name: "Houston County" },
          { "@type": "AdministrativeArea", name: "Middle Georgia" },
        ],
        description:
          "Custom home remodeling company in Warner Robins, GA serving Middle Georgia with kitchen remodels, bathroom renovations, room additions, and whole-home transformations.",
        knowsAbout: SERVICES.map((service) => service.title),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5",
          reviewCount: String(TESTIMONIALS.length),
          bestRating: "5",
          worstRating: "1",
        },
        review: TESTIMONIALS.map((testimonial) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: testimonial.author,
          },
          reviewBody: testimonial.quote.slice(0, 280),
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: COMPANY.name,
        description:
          "Custom home remodeling in Warner Robins, GA and Middle Georgia.",
        publisher: { "@id": `${siteUrl}/#business` },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
