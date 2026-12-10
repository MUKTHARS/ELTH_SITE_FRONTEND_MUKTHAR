/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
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
