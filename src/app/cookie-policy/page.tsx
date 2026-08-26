import Legal from "@/legacy-pages/Legal";
import { apxlMetadata } from "@/lib/seo";
export const metadata = apxlMetadata({ title: "Cookie Policy", description: "Read the APXL Cookie Policy.", path: "/cookie-policy" });
export default function CookiePolicyPage() { return <Legal pageKey="cookie-policy" />; }
