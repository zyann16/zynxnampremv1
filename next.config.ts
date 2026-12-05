import type { NextConfig } from 'next';

// Cloudflare OpenNext serves the Next.js app through a Worker.
// Disable the default Next image optimizer for compatibility with Workers.
const nextConfig: NextConfig = {
  images: { unoptimized: true }
};

export default nextConfig;
