import Portfolio from "@/legacy-pages/Portfolio";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "Our Work — Client Website Projects", description: "See the websites APXL has built for UK businesses — from lead generation sites to SaaS products. Real projects, real results.", path: "/portfolio" });
const portfolioSchema = { "@context": "https://schema.org", "@type": "CollectionPage", "url": "https://apxl.co.uk/portfolio", "name": "APXL Portfolio — Client Website Projects", "about": { "@id": "https://apxl.co.uk/#organization" } };
export default function PortfolioPage() { return <><JsonLd data={portfolioSchema} /><Portfolio /></>; }
