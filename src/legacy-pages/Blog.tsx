"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Blog / Insights Page */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { Link } from "@/lib/wouter";
import { ArrowUpRight, Clock } from "lucide-react";
import type { MouseEvent } from "react";

const POSTS = [
  {
    slug: "linkedin-b2b-leads-without-paid-ads",
    title: "How to Generate B2B Leads on LinkedIn Without Paid Ads",
    meta: "Learn how to generate B2B leads on LinkedIn without paid ads using stronger positioning, useful content, thoughtful outreach and a simple follow-up process.",
    category: "B2B Lead Generation",
    readTime: "10 min read",
    date: "26 Aug 2026",
    intro: "LinkedIn can become a valuable B2B lead generation channel without paid ads when your positioning, content, outreach and follow-up work together. This practical guide explains how to turn visibility into better-quality sales conversations.",
    headings: ["Start with a narrow B2B target", "Turn your profile into a conversion page", "Create content around buying questions", "Use value-first outreach", "Build a follow-up loop"],
  },
  {
    slug: "lead-generation-landing-page-checklist",
    title: "Lead Generation Landing Page Checklist: Turn Visitors into Qualified Enquiries",
    meta: "Use this practical lead generation landing page checklist to turn more relevant visitors into qualified enquiries for your UK business.",
    category: "Conversion",
    readTime: "9 min read",
    date: "19 Aug 2026",
    intro: "A landing page should make one specific offer clear and help the right visitor take one useful next step. Use this practical checklist to build pages that qualify as well as convert.",
    headings: ["Give the page one job", "Lead with a specific outcome", "Build trust before the form", "Qualify without friction", "Measure lead quality"],
  },
  {
    slug: "aeo-technical-guide-ai-search-visibility",
    title: "AEO: The Complete Technical Guide to Getting Found by AI Search Engines",
    meta: "Learn practical AEO steps — llms.txt, robots.txt, structured data and more — to improve your website's visibility in AI search tools and Google AI Overviews.",
    category: "AEO & AI Search",
    readTime: "12 min read",
    date: "17 Jun 2026",
    featured: true,
    intro: "Search is changing faster than at any point in the last two decades. AI-powered tools like ChatGPT, Perplexity, Google AI Overviews, and Microsoft Copilot are now answering millions of queries directly — without sending users to a website at all. This guide covers every technical step you need to take to make your website visible to AI search engines — from llms.txt and structured data to entity optimisation and content architecture.",
    headings: [
      "What is AEO and why does it matter?",
      "Step 1: Create and publish a llms.txt file",
      "Step 2: Optimise your robots.txt for AI crawlers",
      "Step 3: Implement comprehensive structured data (JSON-LD)",
      "Step 4: Reduce dynamic rendering",
      "Step 5: Entity optimisation",
      "Step 6: Content architecture — write for AI citation",
      "Step 7: Submit your sitemap and monitor AI crawler activity",
    ],
  },
  {
    slug: "what-is-lead-generation",
    title: "What Is Lead Generation and Why Do UK Businesses Need It?",
    meta: "Lead generation is the process of attracting potential customers and turning their interest into an enquiry. Find out why it matters for UK businesses.",
    category: "Lead Generation",
    readTime: "5 min read",
    date: "12 May 2026",
    intro: "Lead generation is one of the most important activities a business can invest in — yet many UK business owners are unclear about what it actually means and how it works in practice. In this article, we explain what lead generation is, why it matters, and how a focused approach can transform the way your business grows.",
    headings: [
      "What does lead generation actually mean?",
      "Why most businesses struggle with lead generation",
      "The difference between good leads and bad leads",
      "How lead generation works for UK businesses",
      "Getting started with a simple lead generation approach",
    ],
  },
  {
    slug: "better-quality-leads",
    title: "How to Get Better Quality Leads for Your Business",
    meta: "Poor quality leads waste time and money. Learn how UK businesses can attract better quality enquiries that are more likely to convert into customers.",
    category: "Strategy",
    readTime: "6 min read",
    date: "5 May 2026",
    intro: "Getting more leads is not always the answer. For many UK businesses, the real problem is not the volume of enquiries — it is the quality. Poor quality leads waste time, drain resources and lead to frustration. This article explains how to attract better quality leads that are more likely to convert into paying customers.",
    headings: [
      "Why lead quality matters more than lead volume",
      "The most common reasons businesses attract poor quality leads",
      "How to define your ideal customer clearly",
      "Practical steps to improve lead quality",
      "Measuring and improving lead quality over time",
    ],
  },
  {
    slug: "why-local-business-marketing-fails",
    title: "Why Most Local Business Marketing Fails",
    meta: "Many local businesses spend money on marketing without seeing results. Find out the most common reasons local business marketing fails and what to do instead.",
    category: "Local Business",
    readTime: "7 min read",
    date: "28 Apr 2026",
    intro: "Thousands of local businesses across the UK spend money on marketing every month without seeing meaningful results. The problem is rarely a lack of effort — it is usually a lack of focus. This article looks at the most common reasons local business marketing fails and what businesses can do differently.",
    headings: [
      "The most common local business marketing mistakes",
      "Why trying to reach everyone reaches no one",
      "The importance of a clear, specific message",
      "Why local SEO matters more than most businesses realise",
      "Building a simple, focused local lead generation approach",
    ],
  },
  {
    slug: "leads-vs-sales-opportunities",
    title: "The Difference Between Leads and Real Sales Opportunities",
    meta: "Not all leads are equal. Understanding the difference between a lead and a genuine sales opportunity can transform how you approach your pipeline.",
    category: "Sales",
    readTime: "5 min read",
    date: "21 Apr 2026",
    intro: "A lead is not the same as a sales opportunity. Many businesses treat every enquiry as a potential customer — but the reality is that most leads require qualification before they become a genuine opportunity. Understanding this distinction is one of the most valuable things a business owner can do to improve their conversion rate.",
    headings: [
      "What is a lead?",
      "What makes a genuine sales opportunity?",
      "How to qualify leads effectively",
      "Building a simple lead qualification process",
      "Why fewer, better opportunities lead to more sales",
    ],
  },
  {
    slug: "ai-lead-generation-uk",
    title: "How AI Can Improve Lead Generation Without Making It Complicated",
    meta: "AI is changing lead generation for UK businesses. Find out how to use AI to improve your enquiry quality without complex systems or technical knowledge.",
    category: "AI & Technology",
    readTime: "6 min read",
    date: "14 Apr 2026",
    intro: "Artificial intelligence is changing the way businesses generate and manage leads. But for most UK business owners, the idea of using AI feels complicated, expensive or out of reach. In this article, we explain how AI can genuinely improve your lead generation — in practical, straightforward ways that do not require technical expertise.",
    headings: [
      "What AI actually means for lead generation",
      "Simple ways AI can improve your enquiry quality",
      "AI for content and messaging",
      "AI for targeting and campaign optimisation",
      "How to get started without overcomplicating things",
    ],
  },
  {
    slug: "simple-lead-generation-system",
    title: "How to Build a Simple Lead Generation System for a Local Business",
    meta: "You do not need a complex marketing funnel to generate consistent leads. Learn how to build a simple, effective lead generation system for your local business.",
    category: "Local Business",
    readTime: "8 min read",
    date: "7 Apr 2026",
    intro: "Most local businesses do not need a complex marketing funnel or an expensive agency retainer to generate consistent leads. What they need is a simple, focused system that brings in enquiries from the right people and makes it easy to follow up. This article walks through how to build exactly that.",
    headings: [
      "Why simplicity is the key to consistent lead generation",
      "The four components of a simple lead generation system",
      "Choosing the right channels for your local business",
      "Building a landing page that converts",
      "Creating a simple follow-up process",
      "Measuring and improving your system over time",
    ],
  },
];

export default function Blog() {
  return (
    <PageWrapper>
      <SEOHead
        title="Lead Generation Insights | APXL Blog"pageType="blog" 
        description="Practical articles on lead generation, local business growth and customer acquisition for UK business owners. Written by APXL, the UK lead generation agency."
        canonical="https://apxl.co.uk/blog"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Insights & Resources</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              Lead generation insights for UK businesses
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              Practical articles on lead generation, local business growth and customer acquisition — written for UK business owners who want clear, actionable advice.
            </p>
          </div>
        </div>
      </section>

      {/* Featured post */}
      {POSTS.filter(p => (p as any).featured).map(post => (
        <section key={post.slug} className="apxl-section" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div style={{ marginBottom: "2rem" }}>
              <span style={{ backgroundColor: "#00E5A0", color: "#0D1B2A", fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.8rem", borderRadius: "2rem" }}>Featured Article</span>
            </div>
            <article style={{ background: "linear-gradient(135deg, #0D1B2A 0%, #0F2744 100%)", borderRadius: "1.25rem", padding: "clamp(2rem, 5vw, 3.5rem)", display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "center", border: "1px solid rgba(0,229,160,0.2)", marginBottom: "3rem" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
                  <span style={{ backgroundColor: "rgba(0,229,160,0.15)", border: "1px solid rgba(0,229,160,0.3)", borderRadius: "2rem", padding: "0.3rem 0.875rem", color: "#00E5A0", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.75rem" }}>{post.category}</span>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem", display: "flex", alignItems: "center", gap: "0.375rem" }}><Clock size={12} /> {post.readTime}</span>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem" }}>{post.date}</span>
                </div>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: "#FFFFFF", fontSize: "clamp(1.25rem, 3vw, 1.875rem)", lineHeight: 1.25, marginBottom: "1rem" }}>{post.title}</h2>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9375rem", lineHeight: 1.75, marginBottom: "1.75rem", maxWidth: "640px" }}>{post.intro.substring(0, 180)}...</p>
                <Link href={`/blog/${post.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "#00E5A0", color: "#0D1B2A", fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.9375rem", padding: "0.75rem 1.75rem", borderRadius: "0.5rem", textDecoration: "none", transition: "opacity 150ms ease" }}
                  onMouseEnter={(e: MouseEvent<HTMLElement>) => e.currentTarget.style.opacity = "0.88"}
                  onMouseLeave={(e: MouseEvent<HTMLElement>) => e.currentTarget.style.opacity = "1"}
                >
                  Read Full Guide <ArrowUpRight size={15} />
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", minWidth: "200px", maxWidth: "260px" }}>
                {post.headings && post.headings.slice(0, 5).map((h: string, i: number) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem" }}>
                    <span style={{ color: "#00E5A0", fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.75rem", minWidth: "1.25rem", marginTop: "2px" }}>{String(i+1).padStart(2,'0')}</span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", lineHeight: 1.5 }}>{h}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      ))}

      {/* Blog grid */}
      <section className="apxl-section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {POSTS.filter(p => !(p as any).featured).map((post) => (
              <article key={post.slug} className="apxl-card" style={{ padding: "2rem", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
                  <span style={{
                    backgroundColor: "rgba(0,229,160,0.1)",
                    border: "1px solid rgba(0,229,160,0.2)",
                    borderRadius: "2rem",
                    padding: "0.25rem 0.75rem",
                    color: "#00E5A0",
                    fontFamily: "'Sora', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                  }}>{post.category}</span>
                  <span style={{ color: "#94A3B8", fontSize: "0.8125rem", display: "flex", alignItems: "center", gap: "0.375rem" }}>
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#0D1B2A", fontSize: "1.0625rem", lineHeight: 1.45, marginBottom: "0.875rem", flex: 1 }}>
                  {post.title}
                </h2>
                <p style={{ color: "#4A5568", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  {post.intro.substring(0, 140)}...
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                  <span style={{ color: "#94A3B8", fontSize: "0.8125rem" }}>{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{
                      color: "#00E5A0",
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.375rem",
                      transition: "gap 150ms ease",
                    }}
                    onMouseEnter={(e: MouseEvent<HTMLElement>) => e.currentTarget.style.gap = "0.625rem"}
                    onMouseLeave={(e: MouseEvent<HTMLElement>) => e.currentTarget.style.gap = "0.375rem"}
                  >
                    Read Article <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="apxl-section apxl-section-alt" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 className="apxl-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "1.25rem" }}>
            Ready to put these ideas into practice?
          </h2>
          <p style={{ color: "#4A5568", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Book a growth call and find out how APXL can help your business generate better quality enquiries.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
