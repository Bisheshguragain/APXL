import HowItWorks from "@/legacy-pages/HowItWorks";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "How It Works — APXL Lead Generation Process", description: "APXL uses a straightforward four-step process to help UK businesses generate better enquiries: understand your business, build a strategy, launch and improve.", path: "/how-it-works" });
const howToSchema = { "@context": "https://schema.org", "@type": "HowTo", "name": "How APXL Lead Generation Works", "url": "https://apxl.co.uk/how-it-works", "step": ["Understand Your Business", "Build the Lead Strategy", "Generate Enquiries", "Improve and Grow"].map((name, index) => ({ "@type": "HowToStep", position: index + 1, name })) };
export default function HowItWorksPage() { return <><JsonLd data={howToSchema} /><HowItWorks /></>; }
