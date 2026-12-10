import type { Metadata } from 'next'
import { siteConfig } from './site'

const SEO_TITLE = `${siteConfig.name} — Clinic software and patient records for Ayurveda and allopathy`

// The social preview image comes from src/app/opengraph-image.tsx.
export const defaultMetadata: Metadata = {
  title: {
    default: SEO_TITLE,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  keywords: [
    'clinic software',
    'Ayurveda clinic software',
    'patient records app',
    'clinic management software India',
    'EMR for small clinics',
    'NAMASTE ICD-11 coding',
    'AI clinical scribe',
    'Saple AI',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    title: SEO_TITLE,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/images/logo.jpeg',
    shortcut: '/images/logo.jpeg',
    apple: '/images/logo.jpeg',
  },
}
