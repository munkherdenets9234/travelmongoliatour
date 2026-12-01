import type { NextConfig } from "next";

// Our Cloudinary account only. /_next/image is reachable without a session, so a wildcard host (or
// a host with no path scope) turns it into an open image proxy that burns Vercel transfer quota.
// Set CLOUDINARY_CLOUD_NAME in the Vercel project if the cloud differs from the default.
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "drttbs82q";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: `/${CLOUD_NAME}/**` },
    ],
    // Cache optimized images for 31 days so repeat views do not re-fetch the origin.
    minimumCacheTTL: 2678400,
    formats: ["image/webp"],
  },
  experimental: {
    serverActions: {
      // Must stay above the MAX_BYTES image cap in src/lib/uploads.ts.
      bodySizeLimit: "11mb",
    },
  },
  async rewrites() {
    return {
      // Serves the default locale at "/" without an HTTP redirect round-trip
      // (canonical tag on the [locale] pages still points search engines to "/en").
      beforeFiles: [{ source: "/", destination: "/en" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
