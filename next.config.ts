import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next.config.ts is natively supported in Next.js 16 (no flag needed)

  // Turbopack is the default bundler in Next.js 16.
  // To fall back to webpack: `next dev --webpack` / `next build --webpack`

  // Opt-in to Cache Components (PPR-based explicit caching)
  cacheComponents: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
