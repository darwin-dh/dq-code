import type { NextConfig } from "next";

// Static export: `npm run build` generates the `out/` folder,
// which uploads as-is to shared hosting such as Hostinger.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
