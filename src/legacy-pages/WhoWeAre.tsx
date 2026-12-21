"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Who We Are Page
 * Merges About + Services + Industries into one page with anchor sections.
 * Design: Navy #0D1B2A | Emerald #00E5A0 | White #FFFFFF
 * SEO: canonical = /who-we-are; old URLs /about /services /industries all point here.
 */
import { useEffect, useRef } from "react";
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";


function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    el.querySelectorAll(".apxl-fade-up").forEach(c => observer.observe(c));
    return () => observer.disconnect();
  }, []);
  return ref;
}

const VALUES = [
  { title: "Clarity over complexity", desc: "We believe the best lead generation is simple, focused and easy to understand. No jargon, no unnecessary complexity." },
  { title: "Quality over quantity", desc: "We would rather send you ten well-qualified enquiries than a hundred that waste your time. Better conversations lead to better outcomes." },
  { title: "Honest communication", desc: "We tell you what is working, what is not, and what we are doing about it. No spin, no inflated reports." },
  { title: "Growth that lasts", desc: "We build lead generation systems designed to improve over time — not quick wins that fade after a month." },
];

const SERVICES = [
  { id: "lead-generation-strategy", label: "Strategy", icon: "🎯", title: "Lead Generation Strategy", summary: "A clear, focused plan built around your business — your offer, your customers, and your goals.", body: `A successful lead generation campaign starts with a clear strategy. Before we build anything, we take the time to understand your business — your offer, your ideal customer, your location, your pricing and your goals. This foundation shapes everything that follows.\n\nWe identify where your ideal customers are searching, what messages resonate with them, and how to position your business in a way that builds trust and encourages action. We then create a focused plan that outlines the channels, messaging and approach we will use to generate enquiries for your business.` },
  { id: "local-lead-generation", label: "Local", icon: "📍", title: "Local Lead Generation", summary: "Attract enquiries from people in your area who are actively looking for your service right now.", body: `Local lead generation is one of the most powerful ways for UK businesses to grow. Whether you serve a single town, a county or a region, attracting enquiries from people in your area who are actively looking for your service is the most direct route to new customers.\n\nWe build local lead generation campaigns that target the right geographic areas, the right search terms and the right audience. We understand how local customers search, what they respond to, and how to make your business visible at the moment they are ready to enquire.` },
  { id: "landing-page-support", label: "Landing Pages", icon: "🖥️", title: "Landing Page Support", summary: "High-converting pages designed to turn visitors into enquiries — built around your specific offer.", body: `A well-designed landing page is one of the most important parts of any lead generation campaign. It is where a potential customer arrives after clicking your ad or finding you in search — and it is where they decide whether to get in touch or leave.\n\nWe create clean, focused landing pages designed to convert visitors into enquiries. Every element — the headline, the copy, the layout, the call to action — is built around your specific offer and your target customer.` },
  { id: "paid-advertising-support", label: "Paid Ads", icon: "📣", title: "Paid Advertising Support", summary: "Fast, targeted campaigns that reach the right people — without burning budget on the wrong audience.", body: `Paid advertising can be one of the fastest ways to generate enquiries — but only when it is set up correctly. Without the right targeting, messaging and landing page, paid campaigns can burn through budget without producing results.\n\nWe provide practical support with paid advertising campaigns designed to reach the right people at the right time. We help you understand where to advertise, how to target your ideal customer, and how to write ads that generate clicks from people who are genuinely interested in your service.` },
  { id: "enquiry-qualification", label: "Qualification", icon: "✅", title: "Enquiry Qualification", summary: "Spend your time on the right enquiries — the ones most likely to convert into paying customers.", body: `Not all enquiries are equal. One of the biggest frustrations for business owners is spending time on people who are not serious, not ready, or simply not the right fit. Enquiry qualification is about making sure the conversations you have are worth having.\n\nWe help you build simple systems to identify which enquiries are most likely to convert, so you can prioritise your time and follow up with the right people first.` },
  { id: "follow-up-support", label: "Follow-Up", icon: "🔁", title: "Follow-Up Support", summary: "Simple, effective follow-up processes that keep conversations warm and stop opportunities going cold.", body: `Most sales opportunities are lost not because the enquiry was poor quality, but because the follow-up was weak or inconsistent. A potential customer who does not hear back quickly, or who receives a generic response, will simply move on to the next option.\n\nWe provide guidance on simple, effective follow-up processes that help you stay in front of potential customers without being pushy or overwhelming.` },
  { id: "seo-content-planning", label: "SEO Content", icon: "🔍", title: "SEO Content Planning", summary: "Rank for the terms your customers are searching and generate consistent, long-term enquiries.", body: `Search engine optimisation is one of the most cost-effective ways to generate consistent, long-term enquiries. When your business appears in search results for the terms your ideal customers are using, you attract people who are already looking for what you offer.\n\nWe provide SEO content planning services designed to help your business rank for the right search terms. We research the keywords your customers are using, identify the content gaps on your website, and create a practical plan for building content that improves your visibility over time.` },
  { id: "growth-consulting", label: "Consulting", icon: "💡", title: "Growth Consulting", summary: "An honest, experienced perspective on what is holding back your growth — and what to do about it.", body: `Sometimes what a business needs most is not a specific campaign or a new landing page — it is a clear perspective on what is holding back growth and what to focus on next. That is what our growth consulting service provides.\n\nWe work with business owners to review their current lead generation approach, identify the biggest opportunities for improvement, and create a practical plan for moving forward.` },
];

const INDUSTRIES = [
  { id: "home-improvement", icon: "🏠", title: "Home Improvement", tagline: "Keep the diary full with local homeowners ready to get a quote." },
  { id: "professional-services", icon: "💼", title: "Professional Services", tagline: "Build a reliable pipeline of well-qualified clients beyond referrals." },
  { id: "recruitment", icon: "🤝", title: "Recruitment", tagline: "Generate more employer enquiries from businesses that need your expertise." },
  { id: "property", icon: "🏢", title: "Property", tagline: "Stay visible and competitive in a fast-moving local market." },
  { id: "healthcare", icon: "🩺", title: "Healthcare", tagline: "Reach patients who are actively searching for your specific treatment." },
  { id: "legal", icon: "⚖️", title: "Legal", tagline: "Attract clients who are ready to instruct — not just browsing." },
  { id: "finance", icon: "📊", title: "Finance", tagline: "Connect with clients who are ready to act — not just researching." },
  { id: "education", icon: "🎓", title: "Education", tagline: "Fill your courses and programmes with motivated, ready-to-enrol students." },
  { id: "local-services", icon: "🔧", title: "Local Services", tagline: "More local enquiries from people who are ready to book or get a quote." },
];

export default function WhoWeAre() {
  const r1 = useFadeUp(), r2 = useFadeUp(), r3 = useFadeUp(), r4 = useFadeUp();

  return (
    <PageWrapper>
      <SEOHead
        title="Who We Are | APXL — Lead Generation Services & Industries UK"
        description="Learn about APXL, our lead generation services, and the UK industries we serve. Strategy, local leads, landing pages, paid ads, SEO content and more."
        canonical="https://apxl.co.uk/who-we-are"
        pageType="who-we-are"
      />

      {/* ── HERO ── */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "760px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Who We Are</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem", lineHeight: 1.15 }}>
              A UK lead generation company built for businesses that want real growth.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8, maxWidth: "640px" }}>
              APXL was built around a simple idea: that UK businesses deserve a straightforward, honest way to generate better quality enquiries — without the complexity, the jargon, or the wasted spend that comes with most marketing agencies.
            </p>
            {/* Anchor nav */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2rem" }}>
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Services", href: "#services" },
                { label: "Industries", href: "#industries" },
              ].map(({ label, href }) => (
                <a key={href} href={href} style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", backgroundColor: "rgba(0,229,160,0.1)", border: "1px solid rgba(0,229,160,0.25)", borderRadius: "2rem", padding: "0.4rem 1rem", color: "#00E5A0", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.8125rem", textDecoration: "none", transition: "background 150ms ease" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,229,160,0.18)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,229,160,0.1)"}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 1 — ABOUT
      ══════════════════════════════════════ */}
      <section id="about" style={{ scrollMarginTop: "100px", backgroundColor: "#F7F9FC", padding: "5rem 0" }} ref={r1}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="wwa-grid">
            <div>
              <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>Our Story</p>
              <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: "1.5rem" }}>
                Simple, qualified enquiries for growing businesses.
              </h2>
              <p className="apxl-fade-up" style={{ color: "#4A5568", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                Too many businesses are spending time and money on marketing that brings in the wrong people. Poor quality enquiries, inconsistent lead flow, and unclear results are problems we hear about constantly from UK business owners.
              </p>
              <p className="apxl-fade-up" style={{ color: "#4A5568", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                APXL was created to solve that. We focus specifically on lead generation — not brand awareness, not social media follower counts, not vanity metrics. We help businesses attract people who are genuinely interested in their service and more likely to take the next step.
              </p>
              <p className="apxl-fade-up" style={{ color: "#4A5568", lineHeight: 1.8 }}>
                We work with a limited number of businesses at any one time so we can give each one the focus it deserves. If you are serious about growing through better quality enquiries, we would like to hear from you.
              </p>
            </div>
            <div className="apxl-fade-up">
              <img
                src="/images/team-meeting_addb18bf.png"
                alt="APXL team discussing lead generation strategy"
                style={{ width: "100%", borderRadius: "1rem", border: "1px solid #E8EDF3" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "5rem 0" }} ref={r2}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>What We Stand For</p>
            <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>Our values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {VALUES.map((v, i) => (
              <div key={v.title} className="apxl-card apxl-fade-up" style={{ padding: "2rem", transitionDelay: `${i * 80}ms` }}>
                <CheckCircle2 size={22} color="#00E5A0" style={{ marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#0D1B2A", fontSize: "1.0625rem", marginBottom: "0.75rem" }}>{v.title}</h3>
                <p style={{ color: "#4A5568", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 2 — SERVICES
      ══════════════════════════════════════ */}
      <section id="services" style={{ scrollMarginTop: "100px", backgroundColor: "#F7F9FC", padding: "5rem 0" }} ref={r3}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "620px", margin: "0 auto 3.5rem" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>What We Offer</p>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, marginBottom: "1rem" }}>
              Lead generation services built around your business
            </h2>
            <p style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75 }}>
              Every service we offer is designed with one goal in mind: helping UK businesses generate better quality enquiries and turn them into real sales opportunities.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.75rem" }} className="wwa-services-grid">
            {SERVICES.map(service => (
              <div key={service.id} id={service.id} style={{ backgroundColor: "#FFFFFF", borderRadius: "1rem", padding: "2rem", border: "1px solid #E2E8F0", boxShadow: "0 4px 16px rgba(13,27,42,0.05)", display: "flex", flexDirection: "column", gap: "1rem", transition: "box-shadow 200ms ease, border-color 200ms ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,229,160,0.12)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,160,0.3)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(13,27,42,0.05)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#E2E8F0"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "0.625rem", backgroundColor: "rgba(0,229,160,0.08)", border: "1px solid rgba(0,229,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", flexShrink: 0 }}>{service.icon}</div>
                  <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#00C48A", textTransform: "uppercase", letterSpacing: "0.08em" }}>{service.label}</span>
                </div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0D1B2A", lineHeight: 1.3, margin: 0 }}>{service.title}</h3>
                <p style={{ color: "#4A5568", fontSize: "0.9375rem", lineHeight: 1.7, margin: 0, flexGrow: 1 }}>{service.summary}</p>
                <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "1rem" }}>
                  {service.body.split("\n\n").map((para, i) => (
                    <p key={i} style={{ color: "#718096", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: i < service.body.split("\n\n").length - 1 ? "0.875rem" : 0 }}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 3 — INDUSTRIES
      ══════════════════════════════════════ */}
      <section id="industries" style={{ scrollMarginTop: "100px", backgroundColor: "#FFFFFF", padding: "5rem 0" }} ref={r4}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "620px", margin: "0 auto 3.5rem" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>Industries We Serve</p>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, marginBottom: "1rem" }}>
              Lead generation for high-value UK services
            </h2>
            <p style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75 }}>
              APXL works with businesses across a range of sectors. Whatever your industry, our focus is the same: better quality enquiries, more sales conversations, and consistent growth.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="wwa-industries-grid">
            {INDUSTRIES.map(ind => (
              <a title="Opens a pre-filled email. Add your details and press Send." key={ind.id} href={GROWTH_CALL_EMAIL_URL} id={ind.id} style={{ backgroundColor: "#F7F9FC", borderRadius: "1rem", border: "1px solid #E2E8F0", padding: "1.75rem", display: "flex", alignItems: "flex-start", gap: "1rem", textDecoration: "none", transition: "box-shadow 200ms ease, border-color 200ms ease, background 200ms ease" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "0 6px 24px rgba(0,229,160,0.1)"; el.style.borderColor = "rgba(0,229,160,0.3)"; el.style.backgroundColor = "#FFFFFF"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "none"; el.style.borderColor = "#E2E8F0"; el.style.backgroundColor = "#F7F9FC"; }}
              >
                <div style={{ fontSize: "1.75rem", lineHeight: 1, flexShrink: 0 }}>{ind.icon}</div>
                <div>
                  <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D1B2A", margin: "0 0 0.375rem" }}>{ind.title}</h3>
                  <p style={{ color: "#00C48A", fontSize: "0.8125rem", margin: "0 0 0.5rem", lineHeight: 1.5, fontWeight: 600 }}>{ind.tagline}</p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", color: "#718096", fontSize: "0.75rem", fontWeight: 600 }}>Get leads <ArrowUpRight size={11} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0", textAlign: "center" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Ready to start?</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#FFFFFF", marginBottom: "1.25rem", lineHeight: 1.2 }}>
            Book a free growth call with APXL
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Book a short growth call and find out whether APXL is the right fit for your business — no obligation.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){ .wwa-grid{ grid-template-columns:1fr!important; } }
        @media(max-width:1024px){ .wwa-services-grid{ grid-template-columns:repeat(2,1fr)!important; } }
        @media(max-width:600px){ .wwa-services-grid{ grid-template-columns:1fr!important; } }
        @media(max-width:1024px){ .wwa-industries-grid{ grid-template-columns:repeat(2,1fr)!important; } }
        @media(max-width:600px){ .wwa-industries-grid{ grid-template-columns:1fr!important; } }
      `}</style>
    </PageWrapper>
  );
}
