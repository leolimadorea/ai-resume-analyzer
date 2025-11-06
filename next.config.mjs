import { createRequire } from 'module';
const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: { allowedOrigins: ['*'] }
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Alias pdf-parse to use the lib file directly, bypassing the index.js debug code
      config.resolve = config.resolve || {}
      config.resolve.alias = config.resolve.alias || {}
      config.resolve.alias['pdf-parse'] = require.resolve('pdf-parse/lib/pdf-parse.js')
    }
    return config
  },
};
export default nextConfig;
