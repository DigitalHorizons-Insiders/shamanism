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
    BACKEND_BASE_URL: "http://localhost:8000/server/api",
    SESSION_SECRET: "T5cB0PfSXR/DNmE7z8ZcY2sROn3VsXB4oXPbS5u0+90=",
  },
};

export default nextConfig;
