"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Services Page — text-box card grid design */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight } from "lucide-react";


const SERVICES = [
  {
    id: "lead-generation-strategy",
    label: "Strategy",
    icon: "🎯",
    title: "Lead Generation Strategy",
    summary: "A clear, focused plan built around your business — your offer, your customers, and your goals.",
    body: `A successful lead generation campaign starts with a clear strategy. Before we build anything, we take the time to understand your business — your offer, your ideal customer, your location, your pricing and your goals. This foundation shapes everything that follows.\n\nWe identify where your ideal customers are searching, what messages resonate with them, and how to position your business in a way that builds trust and encourages action. We then create a focused plan that outlines the channels, messaging and approach we will use to generate enquiries for your business.\n\nOur lead generation strategy service is designed for businesses that want clarity and direction — not a complicated plan full of technical language. You will know exactly what we are doing, why we are doing it, and what success looks like.`,
  },
  {
    id: "local-lead-generation",
    label: "Local",
    icon: "📍",
    title: "Local Lead Generation",
    summary: "Attract enquiries from people in your area who are actively looking for your service right now.",
    body: `Local lead generation is one of the most powerful ways for UK businesses to grow. Whether you serve a single town, a county or a region, attracting enquiries from people in your area who are actively looking for your service is the most direct route to new customers.\n\nWe build local lead generation campaigns that target the right geographic areas, the right search terms and the right audience. We understand how local customers search, what they respond to, and how to make your business visible at the moment they are ready to enquire.\n\nFrom local SEO content to targeted paid campaigns, we use the right combination of approaches for your business and your market. The goal is simple: more enquiries from people in your area who are genuinely interested in what you offer.`,
  },
  {
    id: "landing-page-support",
    label: "Landing Pages",
    icon: "🖥️",
    title: "Landing Page Support",
    summary: "High-converting pages designed to turn visitors into enquiries — built around your specific offer.",
    body: `A well-designed landing page is one of the most important parts of any lead generation campaign. It is where a potential customer arrives after clicking your ad or finding you in search — and it is where they decide whether to get in touch or leave.\n\nWe create clean, focused landing pages designed to convert visitors into enquiries. Every element — the headline, the copy, the layout, the call to action — is built around your specific offer and your target customer. We remove distractions and focus the visitor's attention on one clear next step.\n\nOur landing page support includes the structure, copy and design guidance needed to create pages that perform. We build pages that load quickly, work on mobile, and are optimised for the search terms your customers are using.`,
  },
  {
    id: "paid-advertising-support",
    label: "Paid Ads",
    icon: "📣",
    title: "Paid Advertising Support",
    summary: "Fast, targeted campaigns that reach the right people — without burning budget on the wrong audience.",
    body: `Paid advertising can be one of the fastest ways to generate enquiries — but only when it is set up correctly. Without the right targeting, messaging and landing page, paid campaigns can burn through budget without producing results.\n\nWe provide practical support with paid advertising campaigns designed to reach the right people at the right time. We help you understand where to advertise, how to target your ideal customer, and how to write ads that generate clicks from people who are genuinely interested in your service.\n\nOur approach is focused on results, not activity. We track what is working, cut what is not, and continuously improve the campaign to bring down the cost per enquiry over time. We keep reporting simple and clear so you always know what your budget is producing.`,
  },
  {
    id: "enquiry-qualification",
    label: "Qualification",
    icon: "✅",
    title: "Enquiry Qualification",
    summary: "Spend your time on the right enquiries — the ones most likely to convert into paying customers.",
    body: `Not all enquiries are equal. One of the biggest frustrations for business owners is spending time on people who are not serious, not ready, or simply not the right fit. Enquiry qualification is about making sure the conversations you have are worth having.\n\nWe help you build simple systems to identify which enquiries are most likely to convert, so you can prioritise your time and follow up with the right people first. This might include qualification questions in your contact forms, simple scoring criteria, or guidance on how to handle initial conversations.\n\nThe result is less time wasted on poor quality enquiries and more time spent on people who are genuinely interested in your service and ready to move forward.`,
  },
  {
    id: "follow-up-support",
    label: "Follow-Up",
    icon: "🔁",
    title: "Follow-Up Support",
    summary: "Simple, effective follow-up processes that keep conversations warm and stop opportunities going cold.",
    body: `Most sales opportunities are lost not because the enquiry was poor quality, but because the follow-up was weak or inconsistent. A potential customer who does not hear back quickly, or who receives a generic response, will simply move on to the next option.\n\nWe provide guidance on simple, effective follow-up processes that help you stay in front of potential customers without being pushy or overwhelming. This includes advice on response times, follow-up sequences, and how to keep conversations warm until the customer is ready to commit.\n\nOur follow-up support is practical and straightforward. We do not build complex automation systems — we help you put in place simple habits and processes that make sure fewer opportunities go cold.`,
  },
  {
    id: "seo-content-planning",
    label: "SEO Content",
    icon: "🔍",
    title: "SEO Content Planning",
    summary: "Rank for the terms your customers are searching and generate consistent, long-term enquiries.",
    body: `Search engine optimisation is one of the most cost-effective ways to generate consistent, long-term enquiries. When your business appears in search results for the terms your ideal customers are using, you attract people who are already looking for what you offer.\n\nWe provide SEO content planning services designed to help your business rank for the right search terms. We research the keywords your customers are using, identify the content gaps on your website, and create a practical plan for building content that improves your visibility over time.\n\nOur approach is focused on content that is useful, readable and genuinely helpful to your potential customers — not keyword-stuffed pages that feel artificial. Good SEO content builds trust as well as rankings, and it continues to generate enquiries long after it is published.`,
  },
  {
    id: "growth-consulting",
    label: "Consulting",
    icon: "💡",
    title: "Growth Consulting",
    summary: "An honest, experienced perspective on what is holding back your growth — and what to do about it.",
    body: `Sometimes what a business needs most is not a specific campaign or a new landing page — it is a clear perspective on what is holding back growth and what to focus on next. That is what our growth consulting service provides.\n\nWe work with business owners to review their current lead generation approach, identify the biggest opportunities for improvement, and create a practical plan for moving forward. We ask the right questions, challenge assumptions where necessary, and give honest, straightforward advice based on what we have seen work for businesses like yours.\n\nGrowth consulting is available as a standalone service or as part of a broader engagement. Whether you need a one-off review or ongoing strategic support, we can help you build a clearer, more consistent path to growth.`,
  },
];

export default function Services() {
  return (
    <PageWrapper>
      <SEOHead
        title="Lead Generation Services | APXL UK"pageType="services" 
        description="APXL offers lead generation strategy, landing pages, paid advertising support, enquiry qualification, SEO content planning and growth consulting for UK businesses."
        canonical="https://apxl.co.uk/services"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>What We Offer</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              Lead generation services built around your business
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              Every service we offer is designed with one goal in mind: helping UK businesses generate better quality enquiries and turn them into real sales opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Service cards grid */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto 3.5rem" }}>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, marginBottom: "1rem" }}>
              Eight ways we help you grow
            </h2>
            <p style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75 }}>
              From strategy to execution — every service is practical, focused, and built around your specific business.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.75rem" }} className="services-grid">
            {SERVICES.map(service => (
              <div key={service.id} id={service.id} style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "1rem",
                padding: "2rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px rgba(13,27,42,0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "box-shadow 200ms ease, border-color 200ms ease",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,229,160,0.12)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,160,0.3)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(13,27,42,0.05)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#E2E8F0";
                }}
              >
                {/* Icon + label */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "0.625rem", backgroundColor: "rgba(0,229,160,0.08)", border: "1px solid rgba(0,229,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", flexShrink: 0 }}>
                    {service.icon}
                  </div>
                  <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#00C48A", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {service.label}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0D1B2A", lineHeight: 1.3, margin: 0 }}>
                  {service.title}
                </h3>

                {/* Summary */}
                <p style={{ color: "#4A5568", fontSize: "0.9375rem", lineHeight: 1.7, margin: 0, flexGrow: 1 }}>
                  {service.summary}
                </p>

                {/* Divider */}
                <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "1rem" }}>
                  {service.body.split("\n\n").map((para, i) => (
                    <p key={i} style={{ color: "#718096", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: i < service.body.split("\n\n").length - 1 ? "0.875rem" : 0 }}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:1024px){ .services-grid{ grid-template-columns:repeat(2,1fr)!important; } }
          @media(max-width:600px){ .services-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0", textAlign: "center" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Ready to start?</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#FFFFFF", marginBottom: "1.25rem", lineHeight: 1.2 }}>
            Not sure which service is right for you?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Book a growth call and we will help you identify the best approach for your business — no obligation.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
