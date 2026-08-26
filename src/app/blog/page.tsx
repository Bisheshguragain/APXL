import Blog from "@/legacy-pages/Blog";
import { apxlMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = apxlMetadata({ title: "Blog — Lead Generation, SEO & AEO Insights", description: "Practical lead generation, SEO and AI search visibility insights for UK businesses that want better quality enquiries.", path: "/blog" });
const blogSchema = { "@context": "https://schema.org", "@type": "Blog", "url": "https://apxl.co.uk/blog", "name": "APXL Blog — Lead Generation Insights", "publisher": { "@id": "https://apxl.co.uk/#organization" } };
export default function BlogPage() { return <><JsonLd data={blogSchema} /><Blog /></>; }
