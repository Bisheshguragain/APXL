"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/us-packages") {
    return <>{children}<CookieBanner /></>;
  }
  return <><Navbar /><main>{children}</main><Footer /><CookieBanner /></>;
}
