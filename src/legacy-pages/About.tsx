"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL About Page */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { Link } from "@/lib/wouter";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";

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

export default function About() {
  const r1 = useFadeUp(), r2 = useFadeUp(), r3 = useFadeUp();

  return (
    <PageWrapper>
      <SEOHead
        title="About APXL | UK Lead Generation Company"pageType="about" 
        description="APXL is a UK lead generation company built to help businesses attract better quality enquiries and grow consistently. Learn about our approach and values."
        canonical="https://apxl.co.uk/about"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "720px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>About APXL</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
              A lead generation company built for UK businesses that want real growth.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              APXL was built around a simple idea: that UK businesses deserve a straightforward, honest way to generate better quality enquiries — without the complexity, the jargon, or the wasted spend that comes with most marketing agencies.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="apxl-section apxl-section-alt" ref={r1}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="about-grid">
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
        <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* Values */}
      <section className="apxl-section" ref={r2}>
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

      {/* CTA */}
      <section className="apxl-section apxl-section-alt" ref={r3} style={{ textAlign: "center" }}>
        <div className="container">
          <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", marginBottom: "1.25rem" }}>
            Ready to work with APXL?
          </h2>
          <p className="apxl-fade-up" style={{ color: "#4A5568", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Book a short growth call and find out whether APXL is the right fit for your business.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary apxl-fade-up" style={{ fontSize: "1rem" }}>
            Book a Growth Call <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
