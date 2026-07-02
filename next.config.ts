import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Next.js dev indicator badge defaults to the bottom-left corner,
  // which collides with our required bottom-left Color Palette Selector.
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
