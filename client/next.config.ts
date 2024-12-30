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
<<<<<<< HEAD
    BACKEND_BASE_URL: "http://localhost:8000/server/api",
=======
    BACKEND_BASE_URL: "https://api.theshamanicpath.co.uk/api",
>>>>>>> cc784a34f974706d7ef92286a5f17adbfb589d93
    NEXTAUTH_URL: "https://theshamanicpath.co.uk",
    SESSION_SECRET: "xjsd9dsm2n428v2n23n239d7f8245bbsd",
  },
};

export default nextConfig;
