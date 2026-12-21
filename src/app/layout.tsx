import type { Metadata } from 'next'
import { Providers }     from '@providers/index'
import Navbar            from '@layouts/EnterpriseNavbar/EnterpriseNavbar'
import Footer            from '@layouts/EnterpriseFooter/EnterpriseFooter'
import ScrollToTop       from '@components/common/ScrollToTop/ScrollToTop'
import { defaultMetadata } from '@config/metadata'
import './globals.css'

export const metadata: Metadata = defaultMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Linked here rather than @import-ed in globals.css, so the font CSS
            downloads in parallel with the site's CSS instead of after it. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap" />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  )
}
