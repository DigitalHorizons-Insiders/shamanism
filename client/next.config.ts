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
    NEXTAUTH_URL: "https://theshamanicpath.co.uk",
    SESSION_SECRET: "xjsd9dsm2n428v2n23n239d7f8245bbsd",
  },
};

export default nextConfig;
