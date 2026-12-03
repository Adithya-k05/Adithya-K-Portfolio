/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: [
      "@heroicons/react",
      "react-icons",
      "framer-motion",
    ],
  },
};

module.exports = nextConfig;
