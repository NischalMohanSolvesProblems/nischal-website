/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false };
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
