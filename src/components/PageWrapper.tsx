"use client";

/**
 * PageWrapper — wraps all non-home pages with responsive top padding
 * that accounts for the fixed topbar + navbar height at every breakpoint.
 *
 * Breakpoints (topbar ~38px + navbar):
 *   desktop  : 38 + 116 = 154px
 *   ≤1100px  : 38 + 104 = 142px
 *   ≤900px   : 38 +  96 = 134px
 *   ≤480px   : 34 +  88 = 122px
 */
import React from "react";

interface PageWrapperProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export default function PageWrapper({ children, style, className }: PageWrapperProps) {
  return (
    <>
      <style>{`
        .apxl-page-wrapper { padding-top: 154px; }
        @media(max-width:1100px){ .apxl-page-wrapper { padding-top: 142px; } }
        @media(max-width:900px){  .apxl-page-wrapper { padding-top: 134px; } }
        @media(max-width:480px){  .apxl-page-wrapper { padding-top: 122px; } }
      `}</style>
      <div
        className={`apxl-page-wrapper${className ? ` ${className}` : ""}`}
        style={{ backgroundColor: "#FFFFFF", ...style }}
      >
        {children}
      </div>
    </>
  );
}
