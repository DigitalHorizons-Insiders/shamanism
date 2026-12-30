import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "localhost",
      "theshamanicpath.co.uk",
      "shamanism-bucket.s3.us-east-1.amazonaws.com",
      "d2f3g4tz6bbrel.cloudfront.net",
      "m.media-amazon.com",
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    SESSION_SECRET: "xjsd9dsm2n428v2n23n239d7f8245bbsd",
    // Production defaults; override in .env.local for local development
    BACKEND_BASE_URL:
      process.env.BACKEND_BASE_URL || "https://api.theshamanicpath.co.uk/api",
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || "https://theshamanicpath.co.uk",
    // BACKEND_BASE_URL: "https://dvg8q1ue46.execute-api.us-east-1.amazonaws.com/prod/api",
  },
};

export default nextConfig;
