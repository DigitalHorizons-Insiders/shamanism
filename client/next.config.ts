import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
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
    BACKEND_BASE_URL: "https://api.theshamanicpath.co.uk/api",
    NEXTAUTH_URL: "https://theshamanicpath.co.uk",
    // BACKEND_BASE_URL: "https://dvg8q1ue46.execute-api.us-east-1.amazonaws.com/prod/api",
    // BACKEND_BASE_URL: "http://localhost:8000/api",
    // NEXTAUTH_URL: "http://localhost:3000",
  },
};

export default nextConfig;
