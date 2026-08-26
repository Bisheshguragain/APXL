import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/who-we-are#about", permanent: true },
      { source: "/services", destination: "/who-we-are#services", permanent: true },
      { source: "/industries", destination: "/who-we-are#industries", permanent: true }
    ];
  }
};

export default nextConfig;
