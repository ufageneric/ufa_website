import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      ...[
        ["whole-loan-investors", "whole-loan-acquisitions"],
        ["banks-credit-unions", "banking"],
        ["rmbs-structured-finance", "structured-finance"],
        ["rating-agencies", "ratings-regulatory"],
      ].map(([from, to]) => ({
        source: `/solutions/${from}`,
        destination: `/solutions/${to}`,
        permanent: true,
      })),
      { source: "/blog", destination: "/insights", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
