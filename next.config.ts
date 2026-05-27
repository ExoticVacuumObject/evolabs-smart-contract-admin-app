import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '', // Optional: specify the port if needed (e.g., '3000')
        pathname: '/**', // Optional: specify a path pattern if needed (e.g., '/images/**')
      },
    ],
  },
};

export default nextConfig;
