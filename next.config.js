/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
    // WebP only: AVIF takes 5-10 s per image to encode on the first request,
    // which left the product screens blank while they were being converted.
    formats: ['image/webp'],
    // Converted images are kept for a year instead of 60 seconds.
    minimumCacheTTL: 31536000,
  },
  sassOptions: {
    includePaths: ['./src/styles'],
  },
  // Old URLs from the previous site, sent to the page that replaced them.
  async redirects() {
    return [
      { source: '/for-doctors',   destination: '/clinics',         permanent: true },
      { source: '/for-patients',  destination: '/patients',        permanent: true },
      { source: '/for-hospitals', destination: '/groups',          permanent: true },
      { source: '/case-studies',  destination: '/',                permanent: true },
      { source: '/data',          destination: '/data-processing', permanent: true },
    ]
  },
}

module.exports = nextConfig
