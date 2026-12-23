import type { NextConfig } from "next";

// Keep Node >=24.22.1 for the HTTP keep-alive fix.
const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    // Restrict optimization to local images and WebP output.
    remotePatterns: [],
    formats: ["image/webp"],
    dangerouslyAllowSVG: false,
    dangerouslyAllowLocalIP: false,
  },
};

export default nextConfig;
