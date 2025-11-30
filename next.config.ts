import type { NextConfig } from 'next';

const remotePatterns = [];

if (process.env.NEXT_PUBLIC_STRAPI_URL) {
  try {
    const strapiUrl = new URL(process.env.NEXT_PUBLIC_STRAPI_URL);
    remotePatterns.push({
      protocol: strapiUrl.protocol.replace(':', ''),
      hostname: strapiUrl.hostname,
      port: strapiUrl.port || '',
      pathname: '/uploads/**',
    });
  } catch (error) {
    console.error('Invalid NEXT_PUBLIC_STRAPI_URL', error);
  }
} else {
  // Default to localhost for local development
  remotePatterns.push({
    protocol: 'http',
    hostname: 'localhost',
    port: '1337',
    pathname: '/uploads/**',
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;
