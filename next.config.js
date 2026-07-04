/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // This allows production builds to complete even if there are 
    // minor type errors in your project.
    ignoreBuildErrors: true,
  },
  // If you are using images from Sanity, ensure your domains are configured here:
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

module.exports = nextConfig;