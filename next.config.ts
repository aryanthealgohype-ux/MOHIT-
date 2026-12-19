import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // keep resized images for a month instead of re-making them
    minimumCacheTTL: 2592000,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
