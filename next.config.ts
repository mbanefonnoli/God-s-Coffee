import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // The project sits directly under the home directory; pin the workspace root
  // so Turbopack does not try to adopt C:\Users\ZEUS.
  turbopack: { root: path.resolve(import.meta.dirname) },
  // The whole stylesheet is a few KB; inlining it removes a render-blocking
  // request on the critical path.
  experimental: { inlineCss: true },
};

export default nextConfig;
