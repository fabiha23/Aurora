/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co.com", // <-- correct hostname
        port: "",
        pathname: "/**", // <-- allow all paths under this domain
      },
    ],
  },
};

export default nextConfig;
