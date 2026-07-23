import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  
  //Alowed access from my local network during development
  allowedDevOrigins: ["192.168.0.110"],

  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
