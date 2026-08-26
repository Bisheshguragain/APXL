import Legal from "@/legacy-pages/Legal";
import { apxlMetadata } from "@/lib/seo";
export const metadata = apxlMetadata({ title: "Terms and Conditions", description: "Read APXL's Terms and Conditions.", path: "/terms" });
export default function TermsPage() { return <Legal pageKey="terms" />; }
