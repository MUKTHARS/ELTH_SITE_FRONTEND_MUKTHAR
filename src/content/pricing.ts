import { FACTS, TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'

// Pricing, from the brief. Every plan includes every feature that works
// today; plans differ by size, not by what is locked away.

export const PRICING_HERO = {
  title: 'Priced for the size of your clinic.',
  sub: 'Every plan includes the full product. Prices in INR, plus GST. 14 days free, no card needed.',
}

export const PLANS = [
  { name: 'Solo',   price: '₹2,500 a month',      cta: { label: 'Start free trial', href: TRIAL_HREF } },
  { name: 'Clinic', price: '₹4,500 a month',      cta: { label: 'Start free trial', href: TRIAL_HREF } },
  { name: 'Group',  price: 'From ₹8,000 a month', cta: { label: 'Talk to us',       href: ROUTES.CONTACT } },
]

const INCLUDED = 'Included'
const REMOTE = 'Remote, in a day'

export const PLAN_ROWS: { label: string; values: [string, string, string] }[] = [
  { label: 'For',                               values: ['One doctor', `Up to ${FACTS.clinicPlanMaxDoctors} doctors at one site`, 'More doctors or more than one site'] },
  { label: 'Scribe',                            values: [FACTS.soloScribeLimit ?? INCLUDED, 'Unlimited', 'Unlimited'] },
  { label: 'Patient chart, reports and trends', values: [INCLUDED, INCLUDED, INCLUDED] },
  { label: 'Ayurveda and allopathy',            values: [INCLUDED, INCLUDED, INCLUDED] },
  { label: 'WhatsApp follow-up reminders',      values: [INCLUDED, INCLUDED, INCLUDED] },
  { label: 'MyElth for your patients',          values: ['Free for them', 'Free for them', 'Free for them'] },
  { label: 'Front desk and queue',              values: ['—', INCLUDED, INCLUDED] },
  { label: 'Multi-site and admin view',         values: ['—', '—', INCLUDED] },
  { label: 'Onboarding',                        values: [REMOTE, REMOTE, FACTS.groupOnsiteOnboarding ? 'On-site' : REMOTE] },
]

export const ANNUAL_LINE = 'Pay yearly and get two months free.'

export const PRICING_FAQ = [
  { q: 'Is the trial really free?', a: 'Yes. No card, every feature, and we tell you before it ends.' },
  { q: 'What happens to my data if I leave?', a: 'You can export every record. We delete your data after export if you ask us to.' },
  { q: 'Do patients pay?', a: 'No. MyElth is free for your patients.' },
  { q: 'Can I change plans?', a: 'Any time; the change applies from your next bill.' },
]
