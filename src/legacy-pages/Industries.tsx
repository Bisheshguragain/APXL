"use client";

/* APXL Industries Page — text-box card design */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight } from "lucide-react";

const CALENDLY = "https://calendly.com/bishesh-mayfairtaxadvisors/new-meeting";

const INDUSTRIES = [
  {
    id: "home-improvement",
    icon: "🏠",
    title: "Home Improvement",
    tagline: "Keep the diary full with local homeowners ready to get a quote.",
    body: `The home improvement sector is highly competitive. Homeowners searching for tradespeople, contractors and specialists have more options than ever — which means standing out and generating quality enquiries requires a focused approach.\n\nAPXL helps home improvement businesses attract enquiries from homeowners who are actively looking for their specific service, in their specific area. Whether you offer roofing, extensions, kitchens, bathrooms, landscaping or any other home service, we build lead generation campaigns designed to bring in people who are ready to get a quote.\n\nWe understand that home improvement businesses rely on local reputation and word of mouth — but a consistent flow of new enquiries is what keeps the diary full. We help you build that consistency.`,
  },
  {
    id: "professional-services",
    icon: "💼",
    title: "Professional Services",
    tagline: "Build a reliable pipeline of well-qualified clients beyond referrals.",
    body: `Professional services businesses — accountants, consultants, coaches, advisors and specialists of all kinds — often struggle to generate a consistent pipeline of new clients. Referrals are valuable but unpredictable. APXL helps professional services firms build a more reliable source of qualified enquiries.\n\nWe create lead generation strategies that position your expertise clearly, attract the right type of client, and generate conversations with people who understand the value of what you offer. We focus on quality over quantity — because in professional services, one well-qualified client is worth far more than ten poor-fit enquiries.\n\nOur approach is designed to complement your existing reputation and referral network, not replace it.`,
  },
  {
    id: "recruitment",
    icon: "🤝",
    title: "Recruitment",
    tagline: "Generate more employer enquiries from businesses that need your expertise.",
    body: `Recruitment businesses face a dual challenge: attracting quality candidates and generating enquiries from employers who need their services. APXL helps recruitment agencies and consultancies build lead generation campaigns that address both sides of this equation.\n\nWe help recruitment businesses generate more employer enquiries — the clients who pay for placements and retained searches. We create campaigns that position your specialist knowledge clearly and attract businesses that are actively looking for recruitment support in your sector.\n\nWhether you operate in a niche sector or across multiple disciplines, we build strategies that generate the right conversations with the right employers.`,
  },
  {
    id: "property",
    icon: "🏢",
    title: "Property",
    tagline: "Stay visible and competitive in a fast-moving local market.",
    body: `The property sector moves quickly. Whether you are an estate agent, letting agent, property developer, surveyor or investor, generating a consistent flow of quality enquiries is essential to staying competitive.\n\nAPXL helps property businesses attract enquiries from buyers, sellers, landlords and tenants who are actively looking for their specific service. We understand that property is a local business and that local lead generation requires a different approach to national campaigns.\n\nWe build strategies that make your business visible at the moment potential clients are searching — and that position you as the clear, trustworthy choice in your area.`,
  },
  {
    id: "healthcare",
    icon: "🩺",
    title: "Healthcare",
    tagline: "Reach patients who are actively searching for your specific treatment.",
    body: `Private healthcare providers, clinics, therapists and wellness businesses all face the same challenge: reaching people who need their service at the moment they are ready to book. APXL helps healthcare businesses generate better quality enquiries from people who are actively looking for the specific treatment or service they offer.\n\nWe understand the importance of trust in healthcare marketing. Our approach focuses on building credibility and clarity — helping potential patients understand what you offer, why you are the right choice, and how to take the next step.\n\nAll lead generation campaigns for healthcare businesses are built with sensitivity and professionalism at the forefront.`,
  },
  {
    id: "legal",
    icon: "⚖️",
    title: "Legal",
    tagline: "Attract clients who are ready to instruct — not just browsing.",
    body: `Law firms and legal services businesses operate in a highly competitive market where trust and credibility are everything. Potential clients searching for legal help want to feel confident they are speaking to the right firm before they pick up the phone.\n\nAPXL helps legal businesses generate enquiries from people who are actively searching for their specific area of law — whether that is conveyancing, family law, employment law, personal injury, commercial law or any other specialism.\n\nWe build lead generation strategies that position your firm clearly, attract the right type of client, and generate conversations with people who are ready to instruct.`,
  },
  {
    id: "finance",
    icon: "📊",
    title: "Finance",
    tagline: "Connect with clients who are ready to act — not just researching.",
    body: `Financial services businesses — mortgage brokers, financial advisors, insurance specialists and lending businesses — need a steady flow of quality enquiries from people who are ready to take action. APXL helps finance businesses build lead generation campaigns that attract the right clients at the right time.\n\nWe understand the compliance considerations that apply to financial services marketing and we build campaigns that are straightforward, transparent and focused on generating genuine interest rather than misleading promises.\n\nOur goal is to help you attract people who are actively looking for the specific financial service you offer and who are ready to have a conversation.`,
  },
  {
    id: "education",
    icon: "🎓",
    title: "Education",
    tagline: "Fill your courses and programmes with motivated, ready-to-enrol students.",
    body: `Private schools, tutoring businesses, training providers, e-learning companies and professional development organisations all need a reliable way to generate enquiries from students, parents and professionals who are looking for their specific offering.\n\nAPXL helps education businesses attract enquiries from people who are actively searching for the courses, qualifications or support they need. We build lead generation strategies that communicate the value of your offering clearly and generate conversations with people who are ready to enrol or enquire.\n\nWhether you are targeting parents of school-age children, working professionals looking to upskill, or businesses looking for training solutions, we can help.`,
  },
  {
    id: "local-services",
    icon: "🔧",
    title: "Local Services",
    tagline: "More local enquiries from people who are ready to book or get a quote.",
    body: `Local service businesses are the backbone of the UK economy. Plumbers, electricians, cleaners, pest control companies, security firms, removal companies and hundreds of other local service providers all rely on a consistent flow of local enquiries to keep their business running.\n\nAPXL specialises in local lead generation for service businesses. We help you attract enquiries from people in your area who are actively looking for your service — not just general traffic, but real potential customers who are ready to book or request a quote.\n\nWe understand that local service businesses need practical, no-nonsense support. We keep things simple, clear and focused on what matters: more quality enquiries from your local area.`,
  },
];

export default function Industries() {
  return (
    <PageWrapper>
      <SEOHead
        title="Industries We Serve | APXL Lead Generation UK"pageType="industries" 
        description="APXL generates qualified leads for UK businesses in home improvement, professional services, property, healthcare, legal, finance, recruitment and education."
        canonical="https://apxl.co.uk/industries"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Industries We Serve</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              Lead generation for high-value UK services
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              APXL works with businesses across a range of sectors. Whatever your industry, our focus is the same: better quality enquiries, more sales conversations, and consistent growth.
            </p>
          </div>
        </div>
      </section>

      {/* Industry cards grid */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto 3.5rem" }}>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, marginBottom: "1rem" }}>
              Nine sectors, one focus: qualified enquiries
            </h2>
            <p style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75 }}>
              We have built lead generation campaigns across these sectors — and we know what works in each one.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.75rem" }} className="industries-grid">
            {INDUSTRIES.map(ind => (
              <div key={ind.id} id={ind.id} style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "1rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px rgba(13,27,42,0.05)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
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
                {/* Card header */}
                <div style={{
                  backgroundColor: "#0D1B2A",
                  padding: "1.5rem 1.75rem",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                }}>
                  <div style={{ fontSize: "1.75rem", lineHeight: 1 }}>{ind.icon}</div>
                  <div>
                    <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#FFFFFF", margin: "0 0 0.375rem" }}>
                      {ind.title}
                    </h3>
                    <p style={{ color: "#00E5A0", fontSize: "0.8125rem", margin: 0, lineHeight: 1.5 }}>
                      {ind.tagline}
                    </p>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: "1.5rem 1.75rem", flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                  {ind.body.split("\n\n").map((para, i) => (
                    <p key={i} style={{ color: "#4A5568", fontSize: "0.875rem", lineHeight: 1.75, margin: 0 }}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Card footer */}
                <div style={{ padding: "1.25rem 1.75rem", borderTop: "1px solid #E2E8F0" }}>
                  <a
                    href={CALENDLY}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.375rem",
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                      color: "#00C48A",
                      textDecoration: "none",
                      transition: "gap 150ms ease",
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.gap = "0.625rem"}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.gap = "0.375rem"}
                  >
                    Get leads for {ind.title} <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:1024px){ .industries-grid{ grid-template-columns:repeat(2,1fr)!important; } }
          @media(max-width:600px){ .industries-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0", textAlign: "center" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Don't see your sector?</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#FFFFFF", marginBottom: "1.25rem", lineHeight: 1.2 }}>
            We work across many industries
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Get in touch and we will give you an honest view of whether we can help your business generate better quality enquiries.
          </p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="apxl-btn-primary" style={{ fontSize: "1rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
