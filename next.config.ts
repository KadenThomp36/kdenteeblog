import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push("@prisma/client");
    }
    return config;
  },
  serverExternalPackages: ["@prisma/client"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
      },
      {
        protocol: "https",
        hostname: "fh03ubavgscibyy3.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "minio.tail2c61c0.ts.net",
      },
    ],
  },
};

export default nextConfig;
