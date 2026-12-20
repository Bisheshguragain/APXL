import type { Metadata } from "next";
import USPackages from "@/components/USPackages";
import JsonLd from "@/components/JsonLd";
import { apxlMetadata } from "@/lib/seo";
import { US_PACKAGES_DESCRIPTION, US_PACKAGES_SCHEMA, US_PACKAGES_TITLE, US_PACKAGES_URL } from "@/lib/us-packages-seo";
import "@/components/us-packages.css";

const baseMetadata = apxlMetadata({ title: US_PACKAGES_TITLE, description: US_PACKAGES_DESCRIPTION, path: "/us-packages" });
export const metadata: Metadata = {
  ...baseMetadata,
  alternates: { canonical: US_PACKAGES_URL },
  openGraph: { ...baseMetadata.openGraph, url: US_PACKAGES_URL, locale: "en_US", images: [{ url: `${US_PACKAGES_URL}/opengraph-image`, width: 1200, height: 630, alt: "APXL US professional services content packages: Essential $1,000, Growth $1,200 and Partner $1,800 per month" }] },
  twitter: { card: "summary_large_image", title: `${US_PACKAGES_TITLE} | APXL`, description: US_PACKAGES_DESCRIPTION, images: [`${US_PACKAGES_URL}/opengraph-image`] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};

export default function USPackagesPage() {
  return <><JsonLd data={US_PACKAGES_SCHEMA} /><USPackages /></>;
}
