import Contact from "@/legacy-pages/Contact";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "Contact APXL — Book a Free Growth Call", description: "Email APXL to arrange a free growth strategy call. Share your business goals and preferred times using a pre-filled enquiry email.", path: "/contact" });
const contactSchema = { "@context": "https://schema.org", "@type": "ContactPage", "url": "https://apxl.co.uk/contact", "name": "Contact APXL — Book a Free Growth Call", "about": { "@id": "https://apxl.co.uk/#organization" } };
export default function ContactPage() { return <><JsonLd data={contactSchema} /><Contact /></>; }
