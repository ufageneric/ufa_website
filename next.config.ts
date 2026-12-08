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
      ...[
        ["two-signals-are-better-than-one", "credit-scores-location-mortgage-risk"],
        ["diversified-is-not-the-same-as-safe", "mortgage-pool-diversification-risk"],
        ["property-taxes-fuel-housing-cycle", "property-taxes-housing-cycle"],
        ["forescore-a-new-frontier", "forescore-mortgage-risk-assessment"],
        ["why-mortgage-risk-is-local", "why-mortgage-default-risk-is-local"],
        ["house-price-grwoth-expectations", "house-price-growth-expectations"],
      ].flatMap(([from, to]) =>
        ["/insights", "/blog"].map((base) => ({
          source: `${base}/${from}`,
          destination: `/insights/${to}`,
          permanent: true,
        })),
      ),
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug", destination: "/insights/:slug", permanent: true },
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
