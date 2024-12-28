import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "localhost",
      "theshamanicpath.co.uk",
      "shamanism-bucket.s3.us-east-1.amazonaws.com",
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    BACKEND_BASE_URL: "https://theshamanicpath.co.uk/server/api",
  },
};

export default nextConfig;
