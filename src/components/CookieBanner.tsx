"use client";

/* CookieBanner — GDPR-compliant cookie consent banner
 * Design: dark navy bar fixed to bottom of viewport
 * Persists choice to localStorage under "apxl_cookie_consent"
 * Links to /cookie-policy page
 */
import { useState, useEffect } from "react";
import { Link } from "@/lib/wouter";

const STORAGE_KEY = "apxl_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Small delay so it doesn't flash on first paint
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        .apxl-cookie-banner {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          background-color: #0D1B2A;
          border-top: 2px solid rgba(0, 229, 160, 0.35);
          padding: 1.25rem 1.5rem;
          box-shadow: 0 -4px 32px rgba(0,0,0,0.45);
          animation: cookieSlideUp 0.35s cubic-bezier(0.23,1,0.32,1) both;
        }
        @keyframes cookieSlideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .apxl-cookie-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .apxl-cookie-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          color: rgba(255,255,255,0.82);
          line-height: 1.55;
          flex: 1;
          min-width: 240px;
        }
        .apxl-cookie-text a {
          color: #00E5A0;
          text-decoration: underline;
          text-underline-offset: 2px;
          transition: opacity 150ms ease;
        }
        .apxl-cookie-text a:hover {
          opacity: 0.8;
        }
        .apxl-cookie-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }
        .apxl-cookie-accept {
          background-color: #00E5A0;
          color: #0D1B2A;
          font-family: 'Sora', sans-serif;
          font-size: 0.875rem;
          font-weight: 700;
          padding: 0.6rem 1.4rem;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 150ms ease, transform 100ms ease;
          white-space: nowrap;
        }
        .apxl-cookie-accept:hover {
          background-color: #00c98d;
        }
        .apxl-cookie-accept:active {
          transform: scale(0.97);
        }
        .apxl-cookie-decline {
          background-color: transparent;
          color: rgba(255,255,255,0.55);
          font-family: 'Sora', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          padding: 0.6rem 1rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 6px;
          cursor: pointer;
          transition: color 150ms ease, border-color 150ms ease;
          white-space: nowrap;
        }
        .apxl-cookie-decline:hover {
          color: rgba(255,255,255,0.85);
          border-color: rgba(255,255,255,0.4);
        }
        @media (max-width: 600px) {
          .apxl-cookie-inner {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .apxl-cookie-actions {
            width: 100%;
          }
          .apxl-cookie-accept,
          .apxl-cookie-decline {
            flex: 1;
            text-align: center;
          }
        }
      `}</style>

      <div className="apxl-cookie-banner" role="dialog" aria-label="Cookie consent">
        <div className="apxl-cookie-inner">
          <p className="apxl-cookie-text">
            We use cookies to improve your experience and analyse site traffic. By clicking{" "}
            <strong style={{ color: "#fff" }}>Accept</strong>, you consent to our use of cookies.
            Read our{" "}
            <Link href="/cookie-policy">Cookie Policy</Link>{" "}
            to learn more.
          </p>
          <div className="apxl-cookie-actions">
            <button className="apxl-cookie-decline" onClick={handleDecline}>
              Decline
            </button>
            <button className="apxl-cookie-accept" onClick={handleAccept}>
              Accept All Cookies
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
