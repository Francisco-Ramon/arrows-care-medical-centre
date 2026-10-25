import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/favicon.ico",
        destination: "/brand/acmc-logo-transparent.png",
      },
    ];
  },
};

export default nextConfig;
