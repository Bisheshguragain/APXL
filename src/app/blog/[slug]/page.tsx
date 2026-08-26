import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/legacy-pages/BlogPost";
import { apxlMetadata, BLOG_META } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return Object.keys(BLOG_META).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_META[slug];
  if (!post) return { robots: { index: false, follow: true } };
  return apxlMetadata({ title: post.title, description: post.description, path: `/blog/${slug}`, type: "article", publishedTime: post.date });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_META[slug];
  if (!post) notFound();
  const schema = { "@context": "https://schema.org", "@type": "BlogPosting", "mainEntityOfPage": `https://apxl.co.uk/blog/${slug}`, headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, author: { "@id": "https://apxl.co.uk/#organization" }, publisher: { "@id": "https://apxl.co.uk/#organization" }, inLanguage: "en-GB" };
  return <><JsonLd data={schema} /><BlogPost /></>;
}
