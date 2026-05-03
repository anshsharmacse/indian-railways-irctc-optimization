import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Enable experimental features for better Vercel compatibility
  experimental: {
    // Enable serverActions for Vercel
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  // Environment variables that should be available on the client
  env: {
    NEXT_PUBLIC_APP_NAME: 'IRCTC Catering Analytics',
  },
};

export default nextConfig;
