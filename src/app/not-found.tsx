import type { Metadata } from "next";
import NotFound from "@/legacy-pages/NotFound";

export const metadata: Metadata = { title: "Page Not Found", robots: { index: false, follow: true } };
export default function NotFoundPage() { return <NotFound />; }
