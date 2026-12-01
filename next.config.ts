import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // /_next/image is off: the loader builds Cloudinary transform URLs directly, so image transfer
    // is not billed as Vercel Fast Data Transfer. See src/lib/image-loader.ts.
    loaderFile: "./src/lib/image-loader.ts",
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
