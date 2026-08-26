"use client";

/* APXL SEO Head — page metadata, canonical URLs, social previews and JSON-LD */
import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  pageType?: "home" | "about" | "who-we-are" | "services" | "industries" | "how-it-works" | "blog" | "contact" | "portfolio" | "legal";
  robots?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  ogImage?: string;
}

const PAGE_SCHEMAS: Record<string, Record<string, unknown>> = {
  about: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://apxl.co.uk/who-we-are#webpage",
    "url": "https://apxl.co.uk/who-we-are",
    "name": "Who We Are — APXL Lead Generation Agency",
    "description": "Learn about APXL, our lead generation services, values, and the UK industries we serve.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" },
    "about": { "@id": "https://apxl.co.uk/#organization" }
  },
  "who-we-are": {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://apxl.co.uk/who-we-are#webpage",
    "url": "https://apxl.co.uk/who-we-are",
    "name": "Who We Are — APXL Lead Generation Agency",
    "description": "Learn about APXL, our lead generation services, values, and the UK industries we serve.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" },
    "about": { "@id": "https://apxl.co.uk/#organization" }
  },
  services: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://apxl.co.uk/who-we-are#services",
    "url": "https://apxl.co.uk/who-we-are#services",
    "name": "Lead Generation Services — APXL",
    "description": "Explore APXL's lead generation services, including strategy, local lead generation, paid advertising and SEO content planning.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" },
    "provider": { "@id": "https://apxl.co.uk/#organization" }
  },
  industries: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://apxl.co.uk/who-we-are#industries",
    "url": "https://apxl.co.uk/who-we-are#industries",
    "name": "Industries We Serve — APXL Lead Generation",
    "description": "APXL delivers qualified lead generation for professional services, home improvement, recruitment, property, healthcare, legal, finance and local services.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" }
  },
  "how-it-works": {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": "https://apxl.co.uk/how-it-works#howto",
    "url": "https://apxl.co.uk/how-it-works",
    "name": "How APXL Lead Generation Works",
    "description": "A four-step overview of how APXL helps UK businesses generate better enquiries.",
    "step": [
      { "@type": "HowToStep", "position": 1, "name": "Understand Your Business", "text": "Define the business offer, target audience, current challenges and goals." },
      { "@type": "HowToStep", "position": 2, "name": "Build the Lead Strategy", "text": "Create the campaign plan, messaging, channel selection and landing-page approach." },
      { "@type": "HowToStep", "position": 3, "name": "Generate Enquiries", "text": "Launch and monitor the lead generation campaign." },
      { "@type": "HowToStep", "position": 4, "name": "Improve and Grow", "text": "Use campaign data to improve quality, efficiency and long-term growth." }
    ]
  },
  blog: {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://apxl.co.uk/blog#blog",
    "url": "https://apxl.co.uk/blog",
    "name": "APXL Blog — Lead Generation Insights",
    "description": "Lead generation, SEO and AI search visibility insights from APXL.",
    "publisher": { "@id": "https://apxl.co.uk/#organization" }
  },
  contact: {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://apxl.co.uk/contact#webpage",
    "url": "https://apxl.co.uk/contact",
    "name": "Contact APXL — Book a Free Growth Call",
    "description": "Book a free growth strategy call with APXL or get in touch by email.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" }
  },
  portfolio: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://apxl.co.uk/portfolio#webpage",
    "url": "https://apxl.co.uk/portfolio",
    "name": "APXL Portfolio — Client Website Projects",
    "description": "A selection of APXL website and landing-page projects for UK businesses.",
    "isPartOf": { "@id": "https://apxl.co.uk/#website" },
    "about": { "@id": "https://apxl.co.uk/#organization" }
  }
};

const DEFAULT_OG_IMAGE = "https://apxl.co.uk/images/hero-dashboard_49bf2276.png";

export default function SEOHead({
  title,
  description,
  canonical,
  schema,
  pageType,
  robots = "index, follow",
  ogType = "website",
  publishedTime,
  modifiedTime,
  ogImage = DEFAULT_OG_IMAGE,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let element = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const removeMeta = (name: string, property = false) => {
      const attr = property ? "property" : "name";
      document.querySelector(`meta[${attr}="${name}"]`)?.remove();
    };

    setMeta("description", description);
    setMeta("robots", robots);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", ogType, true);
    setMeta("og:image", ogImage, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", ogImage);

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonical);
      setMeta("og:url", canonical, true);
    } else {
      document.querySelector('link[rel="canonical"]')?.remove();
      removeMeta("og:url", true);
    }

    if (ogType === "article") {
      if (publishedTime) setMeta("article:published_time", publishedTime, true);
      if (modifiedTime) setMeta("article:modified_time", modifiedTime, true);
    } else {
      removeMeta("article:published_time", true);
      removeMeta("article:modified_time", true);
    }

    const schemaData = schema || (pageType && PAGE_SCHEMAS[pageType]) || null;
    if (schemaData) {
      document.querySelector('script[data-apxl-page-schema]')?.remove();
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-apxl-page-schema", "true");
      script.textContent = JSON.stringify(schemaData);
      document.head.appendChild(script);
    }

    return () => {
      document.querySelector('script[data-apxl-page-schema]')?.remove();
    };
  }, [title, description, canonical, schema, pageType, robots, ogType, publishedTime, modifiedTime, ogImage]);

  return null;
}
