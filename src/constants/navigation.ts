import type { NavItem, FooterGroup } from '@/types'
import { ROUTES } from './routes'

// Main navigation, as set in the brief. Hospitals and groups is linked from
// Pricing and the footer, not from here.
export const NAV_ITEMS: NavItem[] = [
  { label: 'ElthDoc for clinics',  href: ROUTES.CLINICS },
  { label: 'MyElth for patients',  href: ROUTES.PATIENTS },
  { label: 'Pricing',      href: ROUTES.PRICING },
  { label: 'Trust',        href: ROUTES.TRUST },
  { label: 'About',        href: ROUTES.ABOUT },
]

export const NAV_CTA = {
  label: 'Book a demo',
  href:  ROUTES.CONTACT,
}

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'ElthDoc for clinics',              href: ROUTES.CLINICS },
      { label: 'MyElth for patients',              href: ROUTES.PATIENTS },
      { label: 'ElthDoc for hospitals and groups', href: ROUTES.GROUPS },
      { label: 'Pricing',              href: ROUTES.PRICING },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',   href: ROUTES.ABOUT },
      { label: 'Trust',   href: ROUTES.TRUST },
      { label: 'Contact', href: ROUTES.CONTACT },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy',            href: ROUTES.PRIVACY },
      { label: 'Terms',                     href: ROUTES.TERMS },
      { label: 'Data processing agreement', href: ROUTES.DATA_PROCESSING },
    ],
  },
]
