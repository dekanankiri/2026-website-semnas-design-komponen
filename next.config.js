/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pexels.com",
        port: "",
      },
    ],
    domains: ["semnas.stis.ac.id"],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
