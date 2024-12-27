import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["localhost","shamanism.thedigitalhorizons.com"],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    BACKEND_BASE_URL: "https://shamanism.thedigitalhorizons.com/api",
  },
};

export default nextConfig;
