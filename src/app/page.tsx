import Home from "@/legacy-pages/Home";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "UK Lead Generation Agency", description: "APXL helps UK businesses generate better quality enquiries and consistent growth. Qualified lead generation for local and national businesses.", path: "/" });
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": "What does APXL do?", "acceptedAnswer": { "@type": "Answer", "text": "APXL helps UK businesses generate better quality enquiries through focused lead generation campaigns." } }, { "@type": "Question", "name": "Who is APXL for?", "acceptedAnswer": { "@type": "Answer", "text": "APXL works with UK service businesses that want a clearer, more consistent way to generate quality enquiries." } }, { "@type": "Question", "name": "Can APXL support local businesses?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Local lead generation is one of APXL's core strengths." } }] };
export default function HomePage() { return <><JsonLd data={faqSchema} /><Home /></>; }
