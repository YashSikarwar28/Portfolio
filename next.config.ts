import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return ["/portrait.webp", "/meadow.webp"].map((source) => ({
      source,
      headers: [
        { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      ],
    }));
  },
};

export default nextConfig;
