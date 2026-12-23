import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/resume.pdf",
        destination: "/Bhavya_Bhatt_Academic_CV.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
