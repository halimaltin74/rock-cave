/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "adacavesuites.com",
        pathname: "/en/assets/img/**",
      },
      {
        protocol: "https",
        hostname: "adacavesuites.com",
        pathname: "/assets/img/**",
      },
    ],
  },
};

export default nextConfig;
