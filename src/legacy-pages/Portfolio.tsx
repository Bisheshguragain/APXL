"use client";

/* APXL Portfolio Page
 * Design: Dark Command Centre — Navy #0D1B2A | Emerald #00E5A0 | White #FFFFFF
 * Shows 6 client website projects with real homepage screenshots
 */
import PageWrapper from "@/components/PageWrapper";
import SEOHead from "@/components/SEOHead";
import { ArrowUpRight, Globe, CheckCircle } from "lucide-react";

const CALENDLY = "https://calendly.com/bishesh-mayfairtaxadvisors/new-meeting";

const PROJECTS = [
  {
    name: "Pristine Facilities",
    url: "https://www.pristinefacilities.co.uk/",
    screenshot: "/images/pristinefacilities_0143edb1.webp",
    category: "Commercial Cleaning",
    description:
      "A high-converting lead generation website for a UK industrial and commercial cleaning company. Features service pages, eco-friendly positioning, quote capture forms, and a blog — all optimised for local SEO.",
    tags: ["Lead Generation", "Local SEO", "Service Pages", "Blog"],
  },
  {
    name: "Chelmark",
    url: "https://chelmark.co.uk/",
    screenshot: "/images/chelmark_6cc019e2.webp",
    category: "Recruitment Agency",
    description:
      "A professional lead generation website for a UK recruitment agency. Clean, trust-focused design with sector specialisms, candidate and employer landing pages, and clear calls-to-action to drive enquiries from businesses looking to hire.",
    tags: ["Recruitment", "Lead Generation", "Employer Enquiries", "Candidate Attraction"],
  },
  {
    name: "Tax Enquiry Help",
    url: "https://www.taxenquiryhelp.co.uk/",
    screenshot: "/images/taxenquiry_3c872e71.webp",
    category: "Financial & Legal Services",
    description:
      "A specialist lead generation site for HMRC tax enquiry resolution services. Designed to convert anxious taxpayers into qualified leads with clear messaging, trust signals, and a streamlined contact flow.",
    tags: ["Lead Generation", "Financial Services", "Trust Signals", "CTA Optimisation"],
  },
  {
    name: "Phoenix Tax Accountancy",
    url: "https://phoenixtaxaccountancy.co.uk/",
    screenshot: "/images/phoenix_65014da6.webp",
    category: "Accountancy & Tax",
    description:
      "A modern accountancy practice website built to attract small business owners and self-employed clients. Features service listings, pricing transparency, and a strong local SEO foundation.",
    tags: ["Accountancy", "Local SEO", "Small Business", "Lead Capture"],
  },
  {
    name: "Deal Centre",
    url: "https://dealcentre.co.uk/",
    screenshot: "/images/dealcentre_be51f6ef.webp",
    category: "Technology & Hardware",
    description:
      "A B2B e-commerce and lead generation site for a technology hardware reseller. Product listings, order enquiry forms, and a clean professional layout designed to convert business buyers.",
    tags: ["B2B", "Product Listings", "Enquiry Forms", "Tech Sector"],
  },
  {
    name: "CloudTap",
    url: "https://www.cloudtap.co.uk/",
    screenshot: "/images/cloudtap_6927621c.webp",
    category: "SaaS & Technology",
    description:
      "A SaaS product website for a cloud-based technology platform. Bold, modern design with feature highlights, pricing sections, and conversion-focused landing pages built to drive free trial sign-ups.",
    tags: ["SaaS", "Product Website", "Conversion Optimisation", "Tech"],
  },
  {
    name: "Filing Tax Return",
    url: "https://www.filingtaxreturn.co.uk/",
    screenshot: "/images/filingtaxreturn_d8fd32bd.webp",
    category: "Tax & Accountancy",
    description:
      "A clean, conversion-focused website for a UK tax return filing service. Designed to attract self-employed individuals and small business owners searching for help with their self-assessment, with clear trust signals and a streamlined enquiry flow.",
    tags: ["Lead Generation", "Tax Services", "Self-Assessment", "Local SEO"],
  },
  {
    name: "MTD Phoenix — Landing Page",
    url: "https://mtd.phoenixtaxaccountancy.co.uk/",
    screenshot: "/images/mtd-phoenix_df45eaad.webp",
    category: "Landing Page Design",
    description:
      "A focused MTD (Making Tax Digital) landing page for Phoenix Tax Accountancy. Built to capture leads from businesses searching for MTD compliance support — single-purpose design with a strong headline, benefit-led copy, and a direct call-to-action.",
    tags: ["Landing Page", "MTD", "Accountancy", "Conversion Optimisation"],
  },
  {
    name: "Priority COS",
    url: "https://prioritycos.co.uk/",
    screenshot: "/images/prioritycos_4832fc8b.webp",
    category: "Business Services",
    description:
      "A professional website for a UK business services company. Clean, authoritative design with clear service breakdowns, trust signals, and conversion-focused calls-to-action designed to generate quality enquiries from businesses seeking specialist support.",
    tags: ["Lead Generation", "Business Services", "Website Design", "Enquiry Generation"],
  },
];

export default function Portfolio() {
  return (
    <PageWrapper>
      <SEOHead
        title="Our Work | APXL Portfolio — Client Website Projects"
        description="See the websites APXL has built for UK businesses — from lead generation sites to SaaS products. Real projects, real results."
        canonical="https://apxl.co.uk/portfolio"
        pageType="portfolio"
      />

      {/* Hero */}
      <section className="apxl-hero" style={{ borderBottom: "1px solid rgba(0,229,160,0.15)" }}>
        <div className="container">
          <div style={{ maxWidth: "720px" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1.25rem" }}>Our Work</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", marginBottom: "1.5rem", lineHeight: 1.15 }}>
              Websites That Generate<br />
              <span style={{ color: "#00E5A0" }}>Real Business Results</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "clamp(1rem, 2vw, 1.125rem)", lineHeight: 1.8, maxWidth: "600px" }}>
              Every site we build is designed with one goal in mind: turning visitors into qualified leads. Here is a selection of websites we have created for UK businesses across a range of sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ backgroundColor: "#0D1B2A", borderBottom: "1px solid rgba(0,229,160,0.1)", padding: "2rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1.5rem", textAlign: "center" }}>
            {[
              { stat: "6+", label: "Websites Delivered" },
              { stat: "100%", label: "UK-Based Clients" },
              { stat: "SEO", label: "Optimised by Default" },
              { stat: "Fast", label: "Turnaround Times" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "1.75rem", color: "#00E5A0", marginBottom: "0.25rem" }}>{stat}</div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section style={{ backgroundColor: "#F7F9FC", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "2.5rem" }}>
            {PROJECTS.map((project) => (
              <article
                key={project.name}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "1rem",
                  overflow: "hidden",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 2px 12px rgba(13,27,42,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "box-shadow 220ms ease, transform 220ms ease",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 8px 32px rgba(0,229,160,0.12), 0 2px 12px rgba(13,27,42,0.08)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 2px 12px rgba(13,27,42,0.06)";
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* Screenshot */}
                <div style={{ position: "relative", overflow: "hidden", height: "220px", backgroundColor: "#E2E8F0" }}>
                  <img
                    src={project.screenshot}
                    alt={`${project.name} website screenshot`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
                    loading="lazy"
                    width={1280}
                    height={800}
                  />
                  {/* Category badge */}
                  <div style={{ position: "absolute", top: "0.75rem", left: "0.75rem", backgroundColor: "rgba(13,27,42,0.85)", backdropFilter: "blur(6px)", borderRadius: "2rem", padding: "0.25rem 0.75rem", color: "#00E5A0", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.04em" }}>
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.875rem" }}>
                    <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#0D1B2A", fontSize: "1.125rem", margin: 0 }}>
                      {project.name}
                    </h2>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#00E5A0", fontSize: "0.8125rem", fontWeight: 600, textDecoration: "none", transition: "opacity 150ms ease" }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.75"}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
                    >
                      <Globe size={13} /> Visit <ArrowUpRight size={12} />
                    </a>
                  </div>

                  <p style={{ color: "#4A5568", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "1.25rem", flex: 1 }}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{ backgroundColor: "rgba(0,229,160,0.08)", border: "1px solid rgba(0,229,160,0.2)", borderRadius: "2rem", padding: "0.2rem 0.625rem", color: "#0D7A5A", fontSize: "0.7rem", fontWeight: 600, fontFamily: "'Sora', sans-serif" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What we deliver */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "0.75rem" }}>What You Get</p>
            <h2 className="apxl-heading" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", marginBottom: "1rem" }}>Every Website We Build Includes</h2>
            <p style={{ color: "#718096", fontSize: "1rem", maxWidth: "560px", margin: "0 auto", lineHeight: 1.75 }}>
              We do not just build websites — we build lead generation machines. Every project comes with the same high standard.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
            {[
              "Mobile-first responsive design",
              "Full SEO optimisation (on-page + technical)",
              "Fast load times — Core Web Vitals compliant",
              "Clear calls-to-action on every page",
              "Lead capture forms or Calendly integration",
              "Google Analytics & Search Console setup",
              "GDPR-compliant cookie consent banner",
              "Blog / content section for ongoing SEO",
              "Schema markup for rich search results",
            ].map(item => (
              <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "1.125rem 1.25rem", backgroundColor: "#F7F9FC", borderRadius: "0.75rem", border: "1px solid #E2E8F0" }}>
                <CheckCircle size={16} style={{ color: "#00E5A0", flexShrink: 0, marginTop: "2px" }} />
                <span style={{ color: "#2D3748", fontSize: "0.9rem", lineHeight: 1.55, fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0D1B2A", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "620px", margin: "0 auto" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Ready to Get Started?</p>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: "#FFFFFF", fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", marginBottom: "1.25rem", lineHeight: 1.2 }}>
              Want a Website That Actually Generates Leads?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2.25rem" }}>
              Book a free 30-minute growth call with the APXL team. We will discuss your goals, your market, and exactly how we can build you a site that converts.
            </p>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="apxl-btn-primary"
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontSize: "1.0625rem", padding: "1rem 2.25rem" }}
            >
              Book a Free Growth Call <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
