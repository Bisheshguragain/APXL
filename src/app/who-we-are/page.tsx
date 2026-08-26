import WhoWeAre from "@/legacy-pages/WhoWeAre";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "Who We Are — Lead Generation Services & Industries UK", description: "Learn about APXL, our lead generation services, and the UK industries we serve. Strategy, local leads, landing pages, paid ads, SEO content and more.", path: "/who-we-are" });
const aboutSchema = { "@context": "https://schema.org", "@type": "AboutPage", "@id": "https://apxl.co.uk/who-we-are#webpage", "url": "https://apxl.co.uk/who-we-are", "name": "Who We Are — APXL Lead Generation Agency", "about": { "@id": "https://apxl.co.uk/#organization" } };
export default function WhoWeArePage() { return <><JsonLd data={aboutSchema} /><WhoWeAre /></>; }
