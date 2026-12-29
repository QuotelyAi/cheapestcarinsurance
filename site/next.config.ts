import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cheapestcarinsurancetulsa.com',
        pathname: '/wp-content/**',
      },
      {
        protocol: 'https',
        hostname: '*.cheapestcarinsurancetulsa.com',
        pathname: '/wp-content/**',
      },
    ],
  },
  output: 'standalone',
};

export default nextConfig;
