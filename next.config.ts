import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // sodium-native is a Node.js native addon used by @stellar/stellar-base.
      // In the browser, the SDK automatically falls back to pure JS crypto.
      // These stubs suppress harmless "Critical dependency" build warnings.
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    // Suppress dynamic require warnings from sodium-native / require-addon
    config.ignoreWarnings = [
      { module: /node_modules\/sodium-native/ },
      { module: /node_modules\/require-addon/ },
    ];
    return config;
  },
};

export default nextConfig;
