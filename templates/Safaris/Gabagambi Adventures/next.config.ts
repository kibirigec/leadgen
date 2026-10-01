import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site — deployed to Cloudflare Pages, no server runtime needed.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
