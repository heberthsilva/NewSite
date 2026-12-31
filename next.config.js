const withNextIntl = require('next-intl/plugin')('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack: (config, { isServer, dev }) => {
    // Disable webpack cache to avoid EISDIR error on Windows
    config.cache = false;
    // Disable snapshot resolve dependencies that causes the EISDIR error
    config.snapshot = {
      ...config.snapshot,
      resolveBuildDependencies: { hash: false, timestamp: false },
    };
    return config;
  },
};

module.exports = withNextIntl(nextConfig);
