/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com", "cdn.razorpay.com"],
  },
  eslint: {
    dirs: ["src"],
  },
};

module.exports = nextConfig;
