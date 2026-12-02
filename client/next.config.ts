import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client components read process.env.BACKEND_BASE_URL directly, so it must be inlined at build time
  env: {
    BACKEND_BASE_URL: process.env.BACKEND_BASE_URL,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "nbg1.your-objectstorage.com" },
      { protocol: "https", hostname: "d2f3g4tz6bbrel.cloudfront.net" },
    ],
  },
};

export default nextConfig;
