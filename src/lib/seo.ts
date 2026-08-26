import type { Metadata } from "next";

export const SITE_URL = "https://apxl.co.uk";
export const DEFAULT_OG_IMAGE = "/images/hero-dashboard_49bf2276.png";

type MetadataInput = { title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string };

export function apxlMetadata({ title, description, path, type = "website", publishedTime }: MetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: "APXL",
      locale: "en_GB",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 675, alt: "APXL lead generation dashboard" }],
      ...(publishedTime ? { publishedTime, modifiedTime: publishedTime } : {})
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] }
  };
}

export const BLOG_META: Record<string, { title: string; description: string; date: string }> = {
  "linkedin-b2b-leads-without-paid-ads": { title: "How to Generate B2B Leads on LinkedIn Without Paid Ads", description: "Learn how to generate B2B leads on LinkedIn without paid ads using stronger positioning, useful content, thoughtful outreach and a simple follow-up process.", date: "2026-08-26T00:00:00.000Z" },
  "lead-generation-landing-page-checklist": { title: "Lead Generation Landing Page Checklist: Turn Visitors into Qualified Enquiries", description: "Use this practical lead generation landing page checklist to turn more relevant visitors into qualified enquiries for your UK business.", date: "2026-08-19T00:00:00.000Z" },
  "aeo-technical-guide-ai-search-visibility": { title: "AEO: The Complete Technical Guide to Getting Found by AI Search Engines", description: "Learn practical AEO steps — llms.txt, robots.txt, structured data and more — to improve your website's visibility in AI search tools and Google AI Overviews.", date: "2026-06-17T00:00:00.000Z" },
  "what-is-lead-generation": { title: "What Is Lead Generation and Why Do UK Businesses Need It?", description: "Lead generation is the process of attracting potential customers and turning their interest into an enquiry. Find out why it matters for UK businesses.", date: "2026-05-12T00:00:00.000Z" },
  "better-quality-leads": { title: "How to Get Better Quality Leads for Your Business", description: "Poor quality leads waste time and money. Learn how UK businesses can attract better quality enquiries that are more likely to convert into customers.", date: "2026-05-05T00:00:00.000Z" },
  "why-local-business-marketing-fails": { title: "Why Most Local Business Marketing Fails", description: "Many local businesses spend money on marketing without seeing results. Find out why local business marketing fails and what to do instead.", date: "2026-04-28T00:00:00.000Z" },
  "leads-vs-sales-opportunities": { title: "The Difference Between Leads and Real Sales Opportunities", description: "Not all leads are equal. Understand the difference between a lead and a genuine sales opportunity to improve your pipeline.", date: "2026-04-21T00:00:00.000Z" },
  "ai-lead-generation-uk": { title: "How AI Can Improve Lead Generation Without Making It Complicated", description: "Learn how UK businesses can use AI to improve enquiry quality without complex systems or technical knowledge.", date: "2026-04-14T00:00:00.000Z" },
  "simple-lead-generation-system": { title: "How to Build a Simple Lead Generation System for a Local Business", description: "Learn how to build a simple, effective lead generation system that creates consistent enquiries for your local business.", date: "2026-04-07T00:00:00.000Z" }
};
