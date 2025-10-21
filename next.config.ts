import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yanamchbtjwdfanmhldo.supabase.co",
      },
    ],
  },
};

export default nextConfig;
