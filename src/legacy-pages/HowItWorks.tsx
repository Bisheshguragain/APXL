"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL How It Works Page — improved visual design with timeline + cards */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";


const STEPS = [
  {
    num: "01",
    title: "Understand Your Business",
    subtitle: "Discovery & Goal Setting",
    icon: "🔍",
    desc: `Before we build anything, we take the time to understand your business properly. We want to know your offer, your ideal customer, your location, your pricing and your goals.\n\nThis is not a quick form or a generic questionnaire. It is a real conversation about what you do, who you serve, and what success looks like for you. The more we understand your business, the better the results we can deliver.\n\nWe also look at what you have tried before, what has worked and what has not. This helps us avoid repeating mistakes and focus on the approaches most likely to work for your specific situation.`,
    outcomes: ["Clear picture of your ideal customer", "Defined goals and success metrics", "Understanding of your competitive position", "Honest assessment of what is possible"],
  },
  {
    num: "02",
    title: "Build The Lead Strategy",
    subtitle: "Strategy & Planning",
    icon: "🗺️",
    desc: `With a clear understanding of your business, we create the message, landing page structure and campaign plan designed to attract people who are genuinely interested in your service.\n\nThis includes identifying the best channels for your business, crafting the right message for your ideal customer, and planning the structure of the campaign from first click to enquiry.\n\nWe keep the strategy simple and focused. You will understand exactly what we are doing and why — no jargon, no unnecessary complexity. Everything is built around generating real enquiries from real people who are interested in what you offer.`,
    outcomes: ["Clear campaign strategy document", "Agreed messaging and positioning", "Channel selection and rationale", "Landing page structure and copy plan"],
  },
  {
    num: "03",
    title: "Generate Enquiries",
    subtitle: "Launch & Execution",
    icon: "🚀",
    desc: `With the strategy in place, we build and launch the campaign. This might include a new landing page, paid advertising, SEO content, or a combination of approaches depending on what is right for your business.\n\nWe focus on attracting people who are actively interested in your service — not just traffic, but real potential customers who are at the point of making a decision. Every element of the campaign is designed to move the right people towards making an enquiry.\n\nWe monitor performance closely from day one. We track which messages are working, which channels are delivering, and where improvements can be made.`,
    outcomes: ["Live lead generation campaign", "Qualified enquiries arriving", "Clear tracking and reporting", "Regular performance updates"],
  },
  {
    num: "04",
    title: "Improve & Grow",
    subtitle: "Optimisation & Growth",
    icon: "📈",
    desc: `The best lead generation campaigns get better over time. Once we have data from the live campaign, we use it to improve every element — the messaging, the targeting, the landing page, the follow-up process.\n\nWe review what is working and what is not on a regular basis, and we make changes based on evidence rather than guesswork. This continuous improvement process is what separates a good lead generation campaign from a great one.\n\nOur goal is to build a lead generation system that becomes more effective and more efficient the longer we work together — delivering better quality enquiries at a lower cost per lead over time.`,
    outcomes: ["Regular performance reviews", "Continuous campaign improvements", "Improving cost per enquiry", "Growing lead volume over time"],
  },
];

const PRINCIPLES = [
  { title: "Honesty first", body: "We only take on clients we believe we can genuinely help. If we do not think we can deliver results for your business, we will tell you." },
  { title: "Quality over quantity", body: "We focus on generating enquiries that are likely to convert — not just filling your inbox with low-quality contacts." },
  { title: "Clarity always", body: "You will always know what we are doing, why we are doing it, and what results it is producing. No jargon, no confusion." },
  { title: "Continuous improvement", body: "We treat every campaign as a learning process. We use data to make decisions and improve performance over time." },
];

export default function HowItWorks() {
  return (
    <PageWrapper>
      <SEOHead
        title="How It Works | APXL Lead Generation Process"pageType="how-it-works" 
        description="APXL uses a straightforward four-step process to help UK businesses generate better enquiries: understand your business, build a strategy, launch and improve."
        canonical="https://apxl.co.uk/how-it-works"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>The Process</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              How APXL generates leads for your business
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              Our process is built around four simple steps. No complexity, no jargon — just a clear, practical approach to generating better quality enquiries for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Step overview strip */}
      <section style={{ backgroundColor: "#00C48A", padding: "2rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0", textAlign: "center" }} className="step-strip">
            {STEPS.map((step, i) => (
              <div key={step.num} style={{
                padding: "1rem 1.5rem",
                borderRight: i < 3 ? "1px solid #E2E8F0" : "none",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "0.375rem",
              }}>
                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#0D1B2A", lineHeight: 1 }}>{step.num}</span>
                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "#1F2937" }}>{step.title}</span>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:700px){ .step-strip{ grid-template-columns:repeat(2,1fr)!important; } }
          @media(max-width:400px){ .step-strip{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* Detailed steps */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {STEPS.map((step, idx) => (
              <div key={step.num} style={{
                display: "grid",
                gridTemplateColumns: idx % 2 === 0 ? "1fr 380px" : "380px 1fr",
                gap: "3rem",
                alignItems: "start",
              }} className="step-detail-grid">

                {/* Text block */}
                <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "1.25rem" }}>
                    <div style={{
                      width: "52px", height: "52px", borderRadius: "0.75rem",
                      backgroundColor: "#0D1B2A", border: "2px solid rgba(0,229,160,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.5rem",
                    }}>
                      {step.icon}
                    </div>
                    <div>
                      <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "0.75rem", color: "#00C48A", textTransform: "uppercase", letterSpacing: "0.1em" }}>{step.subtitle}</span>
                      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "2rem", color: "#0D1B2A", lineHeight: 1, marginTop: "0.125rem" }}>{step.num}</div>
                    </div>
                  </div>
                  <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.125rem)", color: "#0D1B2A", marginBottom: "1.5rem", lineHeight: 1.2 }}>
                    {step.title}
                  </h2>
                  {step.desc.split("\n\n").map((para, i) => (
                    <p key={i} style={{ color: "#4A5568", fontSize: "0.9375rem", lineHeight: 1.85, marginBottom: "1rem" }}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Outcomes card */}
                <div style={{
                  order: idx % 2 === 0 ? 2 : 1,
                  backgroundColor: "#0D1B2A",
                  borderRadius: "1rem",
                  padding: "2rem",
                  border: "1px solid rgba(0,229,160,0.15)",
                  boxShadow: "0 8px 32px rgba(0,229,160,0.06)",
                  position: "sticky",
                  top: "180px",
                }}>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#00E5A0", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
                    What you get from this step
                  </p>
                  {step.outcomes.map(o => (
                    <div key={o} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "1rem" }}>
                      <CheckCircle2 size={16} color="#00E5A0" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9375rem", lineHeight: 1.6 }}>{o}</span>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:900px){
            .step-detail-grid{ grid-template-columns:1fr!important; }
            .step-detail-grid > div{ order:unset!important; position:static!important; }
          }
        `}</style>
      </section>

      {/* Our principles */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto 3.5rem" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>How We Work</p>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2 }}>
              The principles behind everything we do
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }} className="principles-grid">
            {PRINCIPLES.map((p, i) => (
              <div key={i} style={{
                backgroundColor: "#F7F9FC",
                borderRadius: "1rem",
                padding: "1.75rem",
                border: "1px solid #E2E8F0",
                borderTop: "3px solid #00E5A0",
              }}>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D1B2A", marginBottom: "0.75rem" }}>{p.title}</h3>
                <p style={{ color: "#4A5568", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:900px){ .principles-grid{ grid-template-columns:repeat(2,1fr)!important; } }
          @media(max-width:500px){ .principles-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0", textAlign: "center" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Ready to start?</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#FFFFFF", marginBottom: "1.25rem", lineHeight: 1.2 }}>
            Start the process with a growth call
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            A short call is all it takes to find out whether APXL can help your business generate better quality enquiries.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
