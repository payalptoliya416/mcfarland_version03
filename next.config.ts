/** @type {import('next').NextConfig} */
const isExport = process.env.NODE_ENV === "production";

const nextConfig = {
  ...(isExport ? { output: "export" } : {}),

  trailingSlash: true,
  
  images: {
    unoptimized: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
};

export default nextConfig;