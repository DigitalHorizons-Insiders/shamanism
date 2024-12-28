import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["localhost", "theshamanicpath.co.uk"],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    BACKEND_BASE_URL: "https://theshamanicpath.co.uk/server/api",
    NEXTAUTH_URL: "https://theshamanicpath.co.uk",

  },
};

export default nextConfig;
