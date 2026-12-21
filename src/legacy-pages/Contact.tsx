"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Contact Page — no form, direct contact + pre-filled growth-call email */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight, CheckCircle2, Mail, Calendar } from "lucide-react";


export default function Contact() {
  return (
    <PageWrapper>
      <SEOHead
        title="Book a Growth Call | Contact APXL"pageType="contact" 
        description="Email APXL to arrange a free growth strategy call. Share your business goals and preferred times using a pre-filled enquiry email."
        canonical="https://apxl.co.uk/contact"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Get In Touch</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              Let's Talk About Your Growth
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              Ready to start generating better quality enquiries? Use our pre-filled email to tell us about your business and preferred call times. Add your details and press Send — we will get back to you within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Main contact section */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="contact-cards-grid">

            {/* Book a call */}
            <div style={{
              backgroundColor: "#0D1B2A",
              borderRadius: "1rem",
              padding: "2.5rem 2rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "1.25rem",
              border: "1px solid rgba(0,229,160,0.2)",
              boxShadow: "0 8px 32px rgba(0,229,160,0.08)",
            }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "0.75rem", backgroundColor: "rgba(0,229,160,0.12)", border: "1px solid rgba(0,229,160,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Calendar size={24} color="#00E5A0" />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#FFFFFF", marginBottom: "0.625rem" }}>
                  Book a Growth Call
                </h3>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9375rem", lineHeight: 1.7, margin: 0 }}>
                  Open a pre-filled email with a subject line and a simple checklist for your business details, goals and preferred call times. Add your answers and press Send; we will arrange your free growth call by email.
                </p>
              </div>
              <a
                href={GROWTH_CALL_EMAIL_URL}
                className="apxl-btn-primary"
                style={{ marginTop: "auto", fontSize: "0.9375rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                Book Your Free Call <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Email */}
            <div style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1rem",
              padding: "2.5rem 2rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "1.25rem",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 16px rgba(13,27,42,0.06)",
            }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "0.75rem", backgroundColor: "rgba(0,229,160,0.08)", border: "1px solid rgba(0,229,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Mail size={24} color="#00E5A0" />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#0D1B2A", marginBottom: "0.625rem" }}>
                  Email Us
                </h3>
                <p style={{ color: "#718096", fontSize: "0.9375rem", lineHeight: 1.7, margin: "0 0 1rem" }}>
                  Send us a message and we will respond within one business day. We read every email personally — no automated replies.
                </p>
                <a
                  href="mailto:hello@apxl.co.uk"
                  style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0D1B2A", textDecoration: "none", transition: "color 150ms ease" }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#00C48A"}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#0D1B2A"}
                >
                  hello@apxl.co.uk
                </a>
                <p style={{ color: "#A0AEC0", fontSize: "0.8125rem", marginTop: "0.375rem" }}>We reply within 1 business day</p>
              </div>
            </div>

          </div>
        </div>
        <style>{`
          @media(max-width:700px){ .contact-cards-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* What happens next */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto 3.5rem" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>The Process</p>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2 }}>
              What happens after you reach out
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }} className="steps-grid">
            {[
              { n: "01", title: "You get in touch", body: "Send your business details and preferred call times using the pre-filled email. You review the draft and press Send in your email app." },
              { n: "02", title: "We review your situation", body: "We take a look at your business, your market, and what kind of leads would actually move the needle for you." },
              { n: "03", title: "Growth call", body: "We agree a time by email, then have a short, focused call to understand your goals and give you an honest view of what APXL can deliver." },
              { n: "04", title: "We get to work", body: "If we are a good fit, we build your lead generation campaign and start delivering qualified enquiries." },
            ].map(step => (
              <div key={step.n} style={{
                backgroundColor: "#F7F9FC",
                borderRadius: "1rem",
                padding: "2rem 1.75rem",
                border: "1px solid #E2E8F0",
                position: "relative",
                overflow: "hidden",
              }}>
                <span style={{
                  position: "absolute", top: "1.25rem", right: "1.5rem",
                  fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "2.5rem",
                  color: "rgba(0,229,160,0.12)", lineHeight: 1,
                }}>{step.n}</span>
                <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "1.0625rem", color: "#0D1B2A", marginBottom: "0.625rem" }}>{step.title}</p>
                <p style={{ color: "#4A5568", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:900px){ .steps-grid{ grid-template-columns:1fr 1fr!important; } }
          @media(max-width:500px){ .steps-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* APXL is right for you if */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="right-for-you-grid">
            <div>
              <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>Is APXL right for you?</p>
              <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, marginBottom: "1.5rem" }}>
                We work best with businesses that are serious about growth
              </h2>
              <p style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.8 }}>
                APXL is not for everyone — and that is by design. We only take on clients we believe we can genuinely help, so every partnership is built on realistic expectations and honest communication.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                "You want better quality enquiries, not just more traffic",
                "You are serious about growing your business sustainably",
                "You value clear, honest communication over empty promises",
                "You are ready to invest in a proper lead generation approach",
                "You want a partner who takes ownership, not just a vendor",
              ].map((point, i) => (
                <div key={i} style={{
                  display: "flex", gap: "0.875rem", alignItems: "flex-start",
                  backgroundColor: "#FFFFFF", borderRadius: "0.75rem",
                  padding: "1rem 1.25rem", border: "1px solid #E2E8F0",
                }}>
                  <CheckCircle2 size={18} color="#00E5A0" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span style={{ color: "#2D3748", fontSize: "0.9375rem", lineHeight: 1.6 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @media(max-width:800px){ .right-for-you-grid{ grid-template-columns:1fr!important; } }
        `}</style>
      </section>

      {/* Final CTA */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Ready to start?</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#FFFFFF", marginBottom: "1.5rem", lineHeight: 1.2 }}>
            Book your free growth call today
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", lineHeight: 1.8, maxWidth: "520px", margin: "0 auto 2.5rem" }}>
            No obligation, no pressure. Just an honest conversation about whether APXL can help your business grow.
          </p>
          <a
            href={GROWTH_CALL_EMAIL_URL}
            className="apxl-btn-primary"
            style={{ fontSize: "1.0625rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.25rem" }}
          >
            Book a Growth Call <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
