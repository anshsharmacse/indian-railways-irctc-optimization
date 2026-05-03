import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // For Vercel deployment, remove standalone output
  // Vercel handles the build optimization automatically
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  env: {
    NEXT_PUBLIC_APP_NAME: 'IRCTC Catering Analytics',
  },
};

export default nextConfig;
