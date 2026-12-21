"use client";

import { GROWTH_CALL_EMAIL_URL } from "@/lib/growth-call-email";

/* APXL Navbar — Dark Command Centre Design
 * Sticky top nav, deep navy bg, emerald CTA, mobile hamburger
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "@/lib/wouter";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Who We Are", href: "/who-we-are" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "US Packages", href: "/us-packages" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="apxl-header">
      {/* Top contact bar */}
      <div className="apxl-topbar">
        <div className="container apxl-topbar-inner">
          <a href="mailto:hello@apxl.co.uk" className="apxl-topbar-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            hello@apxl.co.uk
          </a>
        </div>
      </div>
      <div className="container apxl-header-inner">
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
          <img
            src="/images/APXLlogo-Copy_ce0fdade.png"
            alt="APXL — Choose Your Lead"
            className="apxl-logo-img"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="apxl-desktop-nav">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`apxl-nav-link${location === link.href ? " active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary apxl-nav-cta">
            Book a Growth Call
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="apxl-hamburger"
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="apxl-mobile-menu">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`apxl-mobile-link${location === link.href ? " active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <a title="Opens a pre-filled email. Add your details and press Send." href={GROWTH_CALL_EMAIL_URL} className="apxl-btn-primary" style={{ marginTop: "0.5rem", justifyContent: "center" }}>
            Book a Growth Call
          </a>
        </div>
      )}

      <style>{`
        .apxl-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background-color: #0F1426;
          border-bottom: 2px solid rgba(0,229,160,0.25);
          transition: all 250ms cubic-bezier(0.23,1,0.32,1);
        }
        .apxl-topbar {
          background-color: #000000;
          border-bottom: 1px solid rgba(0,229,160,0.15);
          padding: 0.6rem 0;
        }
        .apxl-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 2rem;
        }
        .apxl-topbar-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255,255,255,0.85);
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          transition: color 150ms ease;
          letter-spacing: 0.01em;
        }
        .apxl-topbar-link:hover {
          color: #00E5A0;
        }
        @media (max-width: 480px) {
          .apxl-topbar-inner { justify-content: center; gap: 1.25rem; }
          .apxl-topbar-link { font-size: 0.85rem; }
        }
        .apxl-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 116px;
        }
        .apxl-logo-img {
          height: 82px;
          width: auto;
          max-width: 344px;
          display: block;
        }
        .apxl-desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .apxl-nav-link {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          transition: color 150ms ease;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        .apxl-nav-link:hover,
        .apxl-nav-link.active {
          color: #00E5A0;
        }
        .apxl-nav-cta {
          font-size: 0.875rem;
          padding: 0.6rem 1.25rem;
          white-space: nowrap;
        }
        .apxl-hamburger {
          display: none;
          background: none;
          border: none;
          color: #FFFFFF;
          padding: 0.5rem;
          cursor: pointer;
        }
        .apxl-mobile-menu {
          background-color: #0F1426;
          border-top: 1px solid rgba(0,229,160,0.2);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .apxl-mobile-link {
          font-family: 'Sora', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #FFFFFF;
          text-decoration: none;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .apxl-mobile-link.active {
          color: #00E5A0;
        }

        /* Tablet */
        @media (max-width: 1100px) {
          .apxl-header-inner { height: 104px; }
          .apxl-logo-img { height: 72px; max-width: 294px; }
          .apxl-desktop-nav { gap: 1.25rem; }
          .apxl-nav-link { font-size: 0.8rem; }
        }

        /* Mobile */
        @media (max-width: 900px) {
          .apxl-header-inner { height: 96px; }
          .apxl-logo-img { height: 66px; max-width: 266px; }
          .apxl-desktop-nav { display: none; }
          .apxl-hamburger { display: flex; }
        }

        @media (max-width: 480px) {
          .apxl-header-inner { height: 88px; }
          .apxl-logo-img { height: 58px; max-width: 234px; }
        }
      `}</style>
    </header>
  );
}
