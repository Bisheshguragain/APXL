"use client";

import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export default function SiteShell({ children }: { children: ReactNode }) {
  return <><Navbar /><main>{children}</main><Footer /><CookieBanner /></>;
}
