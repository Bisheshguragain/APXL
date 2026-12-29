import { US_PACKAGES_FAQS } from "@/lib/us-packages-content";
import { SITE_URL } from "@/lib/seo";

export const US_PACKAGES_TITLE = "US Content Marketing Packages for Professional Firms";
export const US_PACKAGES_DESCRIPTION = "US content packages for tax, accounting, consulting, roofing, remodeling, HVAC, plumbing, solar and landscaping firms. From $1,000/month with APXL.";
export const US_PACKAGES_URL = "https://www.apxl.co.uk/us-packages";

const packages = [
  { name: "Essential", price: 1000, description: "12 contents + 3 carousels = 15 pieces/month for one LinkedIn platform, with captions, hashtags, calendar, scheduling and a monthly mini-report." },
  { name: "Growth", price: 1200, description: "16 contents + 5 carousels = 21 pieces/month across two platforms, plus one monthly business asset, profile optimization, reporting and a planning call." },
  { name: "Partner", price: 1800, description: "20 contents + 8 carousels = 28 pieces/month, founder and company LinkedIn plus Instagram, a newsletter, two business assets and four short-video scripts." }
];

export const US_PACKAGES_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${US_PACKAGES_URL}#webpage`,
      url: US_PACKAGES_URL,
      name: `${US_PACKAGES_TITLE} | APXL`,
      description: US_PACKAGES_DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${US_PACKAGES_URL}#service` },
      mainEntity: { "@id": `${US_PACKAGES_URL}#service` },
      breadcrumb: { "@id": `${US_PACKAGES_URL}#breadcrumb` },
      dateModified: "2026-12-20"
    },
    {
      "@type": "Service",
      "@id": `${US_PACKAGES_URL}#service`,
      name: "Content marketing for US professional services firms",
      serviceType: "LinkedIn and social media content marketing",
      description: "London-based content planning, copywriting, carousel design, client decks, one-pagers and scheduling for US tax, accounting, consulting, roofing, remodeling, HVAC, plumbing, solar and landscaping firms. All content requires client approval.",
      url: US_PACKAGES_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "United States", identifier: "US" },
      audience: { "@type": "BusinessAudience", audienceType: "US tax, accounting, consulting, roofing, remodeling, HVAC, plumbing, solar and landscaping firms" },
      hasOfferCatalog: { "@id": `${US_PACKAGES_URL}#packages` }
    },
    {
      "@type": "OfferCatalog",
      "@id": `${US_PACKAGES_URL}#packages`,
      name: "APXL US monthly content marketing packages",
      numberOfItems: 3,
      itemListElement: packages.map((pkg) => ({
        "@type": "Offer",
        "@id": `${US_PACKAGES_URL}#${pkg.name.toLowerCase()}-offer`,
        name: `${pkg.name} monthly package`,
        description: pkg.description,
        url: `${US_PACKAGES_URL}#packages`,
        price: pkg.price,
        priceCurrency: "USD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: pkg.price, priceCurrency: "USD", billingDuration: "P1M", unitText: "month" },
        eligibleRegion: { "@type": "Country", name: "United States" },
        seller: { "@id": `${SITE_URL}/#organization` },
        itemOffered: { "@type": "Service", name: `APXL ${pkg.name} content marketing`, description: pkg.description, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "Country", name: "United States" } }
      }))
    },
    {
      "@type": "FAQPage",
      "@id": `${US_PACKAGES_URL}#faq`,
      url: `${US_PACKAGES_URL}#faq`,
      inLanguage: "en-US",
      isPartOf: { "@id": `${US_PACKAGES_URL}#webpage` },
      mainEntity: US_PACKAGES_FAQS.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } }))
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${US_PACKAGES_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "US Packages", item: US_PACKAGES_URL }
      ]
    }
  ]
};
