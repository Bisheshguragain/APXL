import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), title: { default: "APXL | UK Lead Generation Agency", template: "%s | APXL" }, description: "APXL helps UK businesses generate better quality enquiries and consistent growth. Qualified lead generation for local and national businesses.", alternates: { canonical: "/" }, robots: { index: true, follow: true }, icons: { icon: "/images/APXLlogo-Copy_ce0fdade.png" }, openGraph: { type: "website", locale: "en_GB", url: "/", siteName: "APXL", title: "APXL | UK Lead Generation Agency", description: "Qualified lead generation for ambitious UK businesses.", images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 675, alt: "APXL lead generation dashboard" }] }, twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE] }
};

const organizationSchema = { "@context": "https://schema.org", "@graph": [{ "@type": ["Organization", "ProfessionalService"], "@id": `${SITE_URL}/#organization`, "name": "APXL", "url": SITE_URL, "logo": `${SITE_URL}/images/APXLlogo-Copy_ce0fdade.png`, "image": `${SITE_URL}${DEFAULT_OG_IMAGE}`, "description": "APXL is a UK lead generation agency helping businesses generate better quality enquiries and consistent growth.", "email": "hello@apxl.co.uk", "areaServed": { "@type": "Country", "name": "United Kingdom" }, "knowsAbout": ["Lead Generation", "Local Lead Generation", "Landing Pages", "Paid Advertising", "SEO Content", "Enquiry Qualification"] }, { "@type": "WebSite", "@id": `${SITE_URL}/#website`, "url": SITE_URL, "name": "APXL", "publisher": { "@id": `${SITE_URL}/#organization` }, "inLanguage": "en-GB" }] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-GB"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head><body><Script id="apxl-organization-schema" type="application/ld+json" strategy="beforeInteractive">{JSON.stringify(organizationSchema)}</Script><SiteShell>{children}</SiteShell></body></html>; }
