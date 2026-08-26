import Contact from "@/legacy-pages/Contact";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "Contact APXL — Book a Free Growth Call", description: "Book a free growth strategy call with APXL or get in touch by email. Find out how we can help you generate better quality enquiries.", path: "/contact" });
const contactSchema = { "@context": "https://schema.org", "@type": "ContactPage", "url": "https://apxl.co.uk/contact", "name": "Contact APXL — Book a Free Growth Call", "about": { "@id": "https://apxl.co.uk/#organization" } };
export default function ContactPage() { return <><JsonLd data={contactSchema} /><Contact /></>; }
