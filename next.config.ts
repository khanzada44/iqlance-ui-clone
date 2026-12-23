import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "DevAppgrid.com",
        pathname: "/**",
      },
      {
        // Temporary: remove once all images are moved off the staging server
        protocol: "https",
        hostname: "DevAppgrid.dev-staging.live",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;