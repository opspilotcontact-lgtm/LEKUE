import type { NextConfig } from 'next'

const isProd = process.env.GITHUB_ACTIONS === 'true'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: isProd ? '/LEKUE' : '',
  assetPrefix: isProd ? '/LEKUE/' : '',
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
  },
  trailingSlash: true,
}

export default nextConfig
