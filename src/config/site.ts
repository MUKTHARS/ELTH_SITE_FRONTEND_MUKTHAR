import { FACTS } from './facts'

export const siteConfig = {
  name: 'Saple AI',
  tagline: 'One record for every patient. Less writing for every doctor.',
  description:
    'Saple keeps one record of each patient across visits, doctors and systems of medicine, so the doctor spends less time writing and the patient is not lost after the visit.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://saple.ai',
  ogImage: '/opengraph-image',
  email: FACTS.email,
  company: 'Monobot Agentic Automations LLP',
  city: 'Bengaluru, Karnataka',
}
