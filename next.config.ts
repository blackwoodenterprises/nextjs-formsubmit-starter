import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML to ./out, ready for any static host.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
