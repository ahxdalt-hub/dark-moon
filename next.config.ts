import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    // Remove unused framer-motion imports and reduce bundle size
    reactRemoveProperties: process.env.NODE_ENV === "production" ? { properties: ["^data-testid$"] } : false,
  },
  // Reduce image optimization overhead (not using next/image but good practice)
  images: {
    deviceSizes: [640, 768, 1024, 1280],
    formats: ["image/avif", "image/webp"],
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=3600, must-revalidate",
        },
      ],
    },
  ],
};

export default nextConfig;