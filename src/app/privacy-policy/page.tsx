import Legal from "@/legacy-pages/Legal";
import { apxlMetadata } from "@/lib/seo";
export const metadata = apxlMetadata({ title: "Privacy Policy", description: "Read the APXL Privacy Policy.", path: "/privacy-policy" });
export default function PrivacyPolicyPage() { return <Legal pageKey="privacy-policy" />; }
