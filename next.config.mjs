import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  /** @type {import('next').NextConfig} */
  return {
    // Separate dev artifacts from production build artifacts
    // so running build/start does not corrupt a running dev server cache.
    distDir: isDev ? ".next-dev" : ".next",
    webpack: (config, { dev }) => {
      if (dev) {
        config.watchOptions = {
          ...config.watchOptions,
          poll: 1000,
          aggregateTimeout: 300,
          ignored: ["**/.git/**", "**/node_modules/**", "**/.next/**", "**/.next-dev/**"]
        };
      }

      return config;
    }
  };
}
