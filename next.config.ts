import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.NEXT_BASE_PATH ?? "",
  allowedDevOrigins: ["desktop-o6cg5pc.tail5216e9.ts.net"],
};

export default nextConfig;
