"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Home Page — Light-mode sections after dark hero
 * Palette: Deep Navy #0D1B2A | Emerald #00E5A0 | White #FFFFFF | Light Grey #F7F9FC
 */
import { Link } from "@/lib/wouter";
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import SEOHead from "@/components/SEOHead";

const TRUST_POINTS = [
  "UK-focused lead generation",
  "Qualified enquiry strategy",
  "Simple growth systems",
  "Clear communication",
  "Performance-focused approach",
];

const PAIN_POINTS = [
  "Too many poor quality enquiries",
  "Inconsistent lead flow",
  "Wasted time on people who are not serious",
  "Weak follow-up",
  "Unclear marketing results",
  "No simple system for growth",
];

const STEPS = [
  { num: "01", title: "Understand Your Business", desc: "We learn your offer, target customer, location, pricing and goals." },
  { num: "02", title: "Build The Lead Strategy", desc: "We create the message, landing page structure and campaign plan." },
  { num: "03", title: "Generate Enquiries", desc: "We help attract people actively interested in your service." },
  { num: "04", title: "Improve & Grow", desc: "We review what works and improve the process over time." },
];

const SERVICES = [
  { title: "Lead Generation Strategy", desc: "A focused plan built around your business, your offer and your ideal customer." },
  { title: "Local Business Lead Generation", desc: "Targeted campaigns that bring in enquiries from your local area." },
  { title: "Landing Page Creation", desc: "Clean, conversion-focused pages designed to turn visitors into enquiries." },
  { title: "Paid Campaign Support", desc: "Practical support with paid advertising to reach the right people." },
  { title: "Enquiry Qualification", desc: "Simple systems to help you identify which enquiries are worth your time." },
  { title: "Follow-Up Support", desc: "Guidance on simple follow-up processes so fewer opportunities go cold." },
  { title: "SEO Content Planning", desc: "Content strategy built around the search terms your ideal customers use." },
  { title: "Growth Consulting", desc: "Straightforward advice on how to improve your lead flow and grow." },
];

const INDUSTRIES = [
  "Home Improvement", "Professional Services", "Recruitment", "Property",
  "Healthcare", "Finance", "Legal", "Education", "B2B Services", "Local Service Businesses",
];

const FAQS = [
  { q: "What does APXL do?", a: "APXL helps UK businesses generate better quality enquiries. We build focused lead generation campaigns that bring in people who are more likely to need your service and take the next step." },
  { q: "Who is APXL for?", a: "APXL works with UK businesses that want a clearer, more consistent way to generate quality enquiries. Whether you are a local service business or a growing professional services firm, we can help." },
  { q: "Do you only work with certain industries?", a: "No. We work across a range of industries including home improvement, professional services, property, healthcare, legal, finance, recruitment, education and more." },
  { q: "How quickly can I start receiving enquiries?", a: "Timelines vary depending on your business, market and the approach we take. We will give you a realistic expectation during your growth call before we start anything." },
  { q: "Do you guarantee sales?", a: "We do not guarantee sales — no honest agency can. What we focus on is generating better quality enquiries from people who are more likely to be interested in what you offer." },
  { q: "How does pricing work?", a: "Pricing is discussed during your growth call based on your business, goals and the scope of work. We keep things straightforward with no hidden fees." },
  { q: "What makes APXL different from normal marketing agencies?", a: "We focus specifically on lead generation and qualified enquiries, not vanity metrics. Everything we do is designed to bring you real conversations with potential customers." },
  { q: "Can APXL support local businesses?", a: "Yes. Local lead generation is one of our core strengths. We help local businesses attract enquiries from their area and turn them into real opportunities." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #E2E8F0", padding: "1.25rem 0", cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
        <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "#0D1B2A", fontSize: "1rem", margin: 0 }}>{q}</p>
        {open ? <ChevronUp size={18} color="#00E5A0" /> : <ChevronDown size={18} color="#718096" />}
      </div>
      {open && <p style={{ color: "#4A5568", fontSize: "0.9375rem", lineHeight: 1.7, marginTop: "0.75rem", marginBottom: 0 }}>{a}</p>}
    </div>
  );
}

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

export default function Home() {
  const r1 = useFadeUp(), r2 = useFadeUp(), r3 = useFadeUp(), r4 = useFadeUp();
  const r5 = useFadeUp(), r6 = useFadeUp(), r7 = useFadeUp(), r8 = useFadeUp();

  return (
    <div style={{ backgroundColor: "#FFFFFF", minHeight: "100vh" }}>
      <SEOHead
        title="APXL — Leads That Close | UK Lead Generation Agency"
        description="APXL helps UK businesses generate better quality enquiries and consistent growth. Qualified lead generation for local and national businesses."
        canonical="https://apxl.co.uk/"
      />

      {/* ── HERO (dark) ───────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", backgroundColor: "#0D1B2A" }} className="apxl-hero-section">
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(/images/hero-abstract_2fe5f3b5.png)`,
          backgroundSize: "cover", backgroundPosition: "center right", opacity: 0.35,
        }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, #0D1B2A 55%, transparent 100%)" }} />
        <div className="container hero-grid" style={{ position: "relative", zIndex: 2, paddingTop: "5rem", paddingBottom: "5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          <div>
            <p className="apxl-emerald-label" style={{ marginBottom: "1.25rem" }}>UK Lead Generation Agency</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", marginBottom: "1.5rem" }}>
              More Leads.<br />Better Conversations.<br /><span style={{ color: "#00E5A0" }}>More Growth.</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.125rem", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: "520px" }}>
              APXL helps UK businesses attract better quality enquiries and turn them into real sales opportunities.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1rem" }}>
                Book a Growth Call <ArrowUpRight size={16} />
              </a>
              <Link href="/how-it-works" className="apxl-btn-outline-light" style={{ fontSize: "1rem" }}>
                See How It Works
              </Link>
            </div>
          </div>
          {/* Dashboard image — second column */}
          <div className="hero-dash-col" style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", paddingLeft: "2rem" }}>
            <img
              src="/images/hero-dashboard_49bf2276.png"
              alt="Lead generation dashboard showing growth metrics"
              style={{ width: "100%", maxWidth: "580px", borderRadius: "1rem", opacity: 0.9, boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,160,0.12)" }}
            />
          </div>
        </div>
        <style>{`
          @media(max-width:900px){.hero-grid{grid-template-columns:1fr!important;}.hero-dash-col{display:none!important;}}
          /* Desktop: topbar(32px) + navbar(160px) = 192px */
          .apxl-hero-section { padding-top: 142px; }
          /* Tablet ≤1100px: topbar(32px) + navbar(130px) = 162px */
          @media(max-width:1100px){ .apxl-hero-section { padding-top: 132px; } }
          /* Mobile ≤900px: topbar(32px) + navbar(100px) = 132px */
          @media(max-width:900px){ .apxl-hero-section { padding-top: 126px; } }
          /* Small mobile ≤480px: topbar(28px) + navbar(80px) = 108px */
          @media(max-width:480px){ .apxl-hero-section { padding-top: 115px; } }
        `}</style>
      </section>

      {/* ── TRUST STRIP (dark) ───────────────────────────── */}
      <section style={{ backgroundColor: "#0D1B2A", borderTop: "1px solid rgba(0,229,160,0.15)", borderBottom: "1px solid rgba(0,229,160,0.15)", padding: "2.5rem 0" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Built for businesses that want consistent growth</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem 3rem" }}>
            {TRUST_POINTS.map((point) => (
              <div key={point} style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                <CheckCircle2 size={16} color="#00E5A0" />
                <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9375rem", fontFamily: "'Sora', sans-serif", fontWeight: 500 }}>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM (white) ──────────────────────────────── */}
      <section className="apxl-section" ref={r1} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="two-col-grid">
            <div>
              <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>The Problem</p>
              <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", marginBottom: "1.5rem" }}>
                Most businesses do not need more noise. They need better opportunities.
              </h2>
              <p className="apxl-fade-up" style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75, marginBottom: "2rem" }}>
                The problem is not that your business is unknown. The problem is that the enquiries you are getting are the wrong ones — or there are not enough of them.
              </p>
              <Link href="/contact" className="apxl-btn-primary apxl-fade-up">Fix My Lead Flow <ArrowUpRight size={15} /></Link>
            </div>
            <div className="apxl-fade-up" style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {PAIN_POINTS.map((point) => (
                <div key={point} style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem", backgroundColor: "#FFF5F5", border: "1px solid #FED7D7", borderRadius: "0.625rem", padding: "1rem 1.25rem" }}>
                  <span style={{ color: "#E53E3E", fontSize: "1.1rem", lineHeight: 1, marginTop: "1px" }}>✕</span>
                  <span style={{ color: "#2D3748", fontSize: "0.9375rem" }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="apxl-divider" />

      {/* ── SOLUTION (light grey) ────────────────────────── */}
      <section className="apxl-section apxl-section-alt" ref={r2}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="two-col-grid">
            <div className="apxl-fade-up">
              <img
                src="/images/growth-visual_a0a3a376.png"
                alt="Growth metrics showing qualified lead generation results"
                style={{ width: "100%", borderRadius: "1rem", border: "1px solid rgba(0,229,160,0.2)", boxShadow: "0 8px 40px rgba(13,27,42,0.1)" }}
              />
            </div>
            <div>
              <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>The Solution</p>
              <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", marginBottom: "1.5rem" }}>
                APXL helps you attract the right people, not just more people.
              </h2>
              <p className="apxl-fade-up" style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                We build focused lead generation campaigns designed to bring in enquiries from people who are more likely to need your service, trust your offer, and take the next step.
              </p>
              <p className="apxl-fade-up" style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.75, marginBottom: "2rem" }}>
                No complicated systems. No overwhelming dashboards. Just a clearer, more consistent way to grow your business through better quality conversations.
              </p>
              <Link href="/who-we-are#services" className="apxl-btn-outline apxl-fade-up">View Our Services <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (white) ─────────────────────────── */}
      <section className="apxl-section" ref={r3} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>The Process</p>
            <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", maxWidth: "560px", margin: "0 auto 1rem" }}>Four simple steps to better lead flow</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {STEPS.map((step, i) => (
              <div key={step.num} className="apxl-card apxl-fade-up" style={{ padding: "2rem", position: "relative", transitionDelay: `${i * 80}ms` }}>
                <span className="apxl-number">{step.num}</span>
                <div style={{ width: "40px", height: "40px", borderRadius: "0.5rem", backgroundColor: "rgba(0,229,160,0.12)", border: "1px solid rgba(0,229,160,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                  <span style={{ color: "#00C48C", fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "0.875rem" }}>{step.num}</span>
                </div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#0D1B2A", fontSize: "1.0625rem", marginBottom: "0.75rem" }}>{step.title}</h3>
                <p style={{ color: "#4A5568", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/how-it-works" className="apxl-btn-outline apxl-fade-up">Learn More About Our Process</Link>
          </div>
        </div>
      </section>

      <div className="apxl-divider" />

      {/* ── SERVICES (light grey) ────────────────────────── */}
      <section className="apxl-section apxl-section-alt" ref={r4}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>What We Do</p>
            <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>Lead generation built around your business</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {SERVICES.map((service, i) => (
              <div key={service.title} className="apxl-card apxl-fade-up" style={{ padding: "1.75rem", transitionDelay: `${i * 60}ms` }}>
                <div style={{ width: "8px", height: "8px", backgroundColor: "#00E5A0", borderRadius: "50%", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#0D1B2A", fontSize: "1rem", marginBottom: "0.625rem" }}>{service.title}</h3>
                <p style={{ color: "#4A5568", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>{service.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/who-we-are#services" className="apxl-btn-primary apxl-fade-up">View All Services <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES (white) ───────────────────────────── */}
      <section className="apxl-section" ref={r5} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>Who We Help</p>
            <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>Lead generation for high-value services</h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            {INDUSTRIES.map((ind, i) => (
              <Link key={ind} href="/who-we-are#industries" className="apxl-fade-up" style={{ backgroundColor: "#F0FDF9", border: "1px solid rgba(0,229,160,0.35)", borderRadius: "2rem", padding: "0.625rem 1.25rem", color: "#0D1B2A", fontFamily: "'Sora', sans-serif", fontWeight: 500, fontSize: "0.875rem", textDecoration: "none", transition: "all 150ms ease", transitionDelay: `${i * 40}ms` }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#00E5A0"; el.style.backgroundColor = "rgba(0,229,160,0.18)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(0,229,160,0.35)"; el.style.backgroundColor = "#F0FDF9"; }}
              >{ind}</Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link href="/who-we-are#industries" className="apxl-btn-outline apxl-fade-up">Explore Industries</Link>
          </div>
        </div>
      </section>

      <div className="apxl-divider" />

      {/* ── SEO CONTENT (light grey) ─────────────────────── */}
      <section className="apxl-section apxl-section-alt" ref={r6}>
        <div className="container">
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>About APXL</p>
            <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", marginBottom: "1.5rem" }}>Lead Generation Built for UK Businesses</h2>
            <div style={{ color: "#4A5568", fontSize: "1rem", lineHeight: 1.85 }}>
              <p className="apxl-fade-up" style={{ marginBottom: "1.25rem" }}>Lead generation in the UK has changed. Business owners are no longer short of marketing options — they are short of <strong style={{ color: "#0D1B2A" }}>quality enquiries</strong> that actually lead somewhere. At APXL, we focus on one thing: helping UK businesses attract the right people, at the right time, with the right message.</p>
              <p className="apxl-fade-up" style={{ marginBottom: "1.25rem" }}>Whether you are a local service business looking for more customers in your area, or a professional services firm that wants a more consistent pipeline of <strong style={{ color: "#0D1B2A" }}>qualified leads</strong>, APXL builds campaigns around your specific goals. We do not use a one-size-fits-all approach. Every strategy is designed around your offer, your market and your ideal customer.</p>
              <p className="apxl-fade-up" style={{ marginBottom: "1.25rem" }}>Our approach to <strong style={{ color: "#0D1B2A" }}>local lead generation</strong> is straightforward. We identify where your ideal customers are searching, what they respond to, and how to position your business in front of them clearly. From landing page creation to paid campaign support and SEO content planning, we handle the parts of <strong style={{ color: "#0D1B2A" }}>customer acquisition</strong> that most business owners do not have time to manage themselves.</p>
              <p className="apxl-fade-up">The businesses that grow consistently are not always the ones with the biggest budgets. They are the ones with a clear, repeatable way to generate enquiries and convert them into customers. APXL exists to give UK businesses that edge — without the complexity, without the jargon, and without the wasted spend.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDING PARTNER CTA (dark overlay) ──────────── */}
      <section className="apxl-section" ref={r7} style={{ backgroundImage: `url(/images/hero-abstract_2fe5f3b5.png)`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(13,27,42,0.9)" }} />
        <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <div style={{ display: "inline-block", backgroundColor: "rgba(0,229,160,0.1)", border: "1px solid rgba(0,229,160,0.3)", borderRadius: "2rem", padding: "0.375rem 1rem", marginBottom: "1.5rem" }}>
            <span className="apxl-emerald-label apxl-fade-up" style={{ fontSize: "0.7rem" }}>Limited Availability</span>
          </div>
          <h2 className="apxl-heading-light apxl-fade-up" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", marginBottom: "1.25rem" }}>
            We are selective about who we work with.
          </h2>
          <p className="apxl-fade-up" style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem", lineHeight: 1.75, maxWidth: "540px", margin: "0 auto 2.5rem" }}>
            APXL is currently working with a limited number of businesses that want a clearer, more consistent way to generate quality enquiries.
          </p>
          <a href={GROWTH_CALL_EMAIL_URL} title="Opens a pre-filled email. Add your details and press Send." className="apxl-btn-primary apxl-fade-up" style={{ fontSize: "1.0625rem", padding: "0.875rem 2rem" }}>
            Apply for a Growth Call <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* ── FAQ (white) ──────────────────────────────────── */}
      <section className="apxl-section" ref={r8} style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p className="apxl-emerald-label apxl-fade-up" style={{ marginBottom: "1rem" }}>FAQ</p>
              <h2 className="apxl-heading apxl-fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>Common questions answered</h2>
            </div>
            <div className="apxl-fade-up">
              {FAQS.map((faq) => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA (dark navy) ────────────────────────── */}
      <section style={{ textAlign: "center", backgroundColor: "#0D1B2A", padding: "5rem 0" }}>
        <div className="container">
          <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Get Started</p>
          <h2 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", marginBottom: "1.25rem" }}>Ready to create a better lead flow?</h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", lineHeight: 1.75, maxWidth: "480px", margin: "0 auto 2.5rem" }}>
            Book a short growth call and see whether APXL is the right fit for your business.
          </p>
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "1.0625rem", padding: "0.875rem 2rem" }}>
            Book a Growth Call <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){.two-col-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </div>
  );
}
