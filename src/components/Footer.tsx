"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Footer — Dark Command Centre Design */
import { Link } from "@/lib/wouter";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: "#080F18", borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "4rem", paddingBottom: "2rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem", marginBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <img src="/images/APXLlogo-Copy_ce0fdade.png" alt="APXL — Choose Your Lead" style={{ height: "90px", width: "auto", maxWidth: "260px", display: "block", marginBottom: "1.25rem" }} />
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "240px" }}>
              Helping UK businesses generate better quality enquiries and turn them into real growth opportunities.
            </p>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", marginBottom: "1rem", fontSize: "0.875rem" }}>Services</p>
            {["Lead Generation Strategy", "Local Lead Generation", "Landing Page Support", "Paid Advertising Support", "Enquiry Qualification", "SEO Content Planning"].map(s => (
              <Link key={s} href="/who-we-are#services" style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem", marginBottom: "0.5rem", textDecoration: "none", transition: "color 150ms ease" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "#00E5A0"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)"}
              >{s}</Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", marginBottom: "1rem", fontSize: "0.875rem" }}>Company</p>
            {[["Who We Are", "/who-we-are"], ["How It Works", "/how-it-works"], ["Industries", "/who-we-are#industries"], ["Blog", "/blog"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem", marginBottom: "0.5rem", textDecoration: "none", transition: "color 150ms ease" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "#00E5A0"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)"}
              >{label}</Link>
            ))}
          </div>

          {/* CTA */}
          <div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", marginBottom: "1rem", fontSize: "0.875rem" }}>Ready to grow?</p>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
              Book a short growth call and see whether APXL is the right fit for your business.
            </p>
            <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ fontSize: "0.875rem" }}>
              Book a Growth Call <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="apxl-divider" style={{ marginBottom: "1.5rem" }} />

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8125rem" }}>
            © {year} APXL. All rights reserved. Registered in England & Wales.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Cookie Policy", "/cookie-policy"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8125rem", textDecoration: "none", transition: "color 150ms ease" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.35)"}
              >{label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
