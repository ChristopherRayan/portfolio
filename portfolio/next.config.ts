import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Services and skills now live on the home and about pages.
  async redirects() {
    return [
      { source: '/services', destination: '/#services', permanent: true },
      { source: '/skills', destination: '/about#skills', permanent: true },
    ];
  },
};

export default nextConfig;
