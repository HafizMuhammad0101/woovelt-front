/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: [],
    unoptimized: false,
  },
  // Enable static optimization
  trailingSlash: false,
  // Enable compression
  compress: true,
  // Configure webpack for better performance
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Add custom webpack configurations here if needed
    return config;
  },
  // Environment variables
  env: {
    NEXT_PUBLIC_APP_NAME: 'Woovelt',
    NEXT_PUBLIC_APP_DESCRIPTION: 'Climb to clearer rates with Woovelt',
  },
};

export default nextConfig;
