import type { MetadataRoute } from "next";
import { BLOG_META, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-08-12T00:00:00.000Z");
  const core = ["", "/who-we-are", "/how-it-works", "/portfolio", "/blog", "/contact", "/privacy-policy", "/terms", "/cookie-policy"];
  return [
    ...core.map((path, index) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: index === 0 || path === "/blog" ? "weekly" as const : "monthly" as const, priority: index === 0 ? 1 : 0.8 })),
    { url: "https://www.apxl.co.uk/us-packages", lastModified: new Date("2026-12-20T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    ...Object.entries(BLOG_META).map(([slug, post]) => ({ url: `${SITE_URL}/blog/${slug}`, lastModified: new Date(post.date), changeFrequency: "monthly" as const, priority: 0.7 }))
  ];
}
