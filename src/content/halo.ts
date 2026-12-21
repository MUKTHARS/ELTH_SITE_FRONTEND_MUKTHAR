import { FACTS, TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'
import { E_GOVERNANCE } from './enterprise'
import { HOME_CTA } from './home'

// Copy for the Halo-theme homepage (design-samples/Saple-website-design-direction.pdf).
// Every claim is one the site already makes; anything that depends on an
// unconfirmed fact reads it from src/config/facts.ts.

const IMG = '/images/halo'

export const H_IMG = {
  hero: `${IMG}/hero-s.webp`,
  s: `${IMG}/glass-s.webp`,
  orb: `${IMG}/glass-orb.webp`,
  shield: `${IMG}/glass-shield.webp`,
  heart: `${IMG}/glass-heart.webp`,
  capsule: `${IMG}/glass-capsule.webp`,
  keys: `${IMG}/glass-keys.webp`,
  chart: `${IMG}/ui-chart.webp`,
  scribe: `${IMG}/ui-scribe.webp`,
  admin: `${IMG}/ui-admin.webp`,
  myelth: `${IMG}/ui-myelth.webp`,
  access: `${IMG}/ui-access.webp`,
}

export const H_HERO = {
  line: 'One record for every patient.',
  accent: 'Less writing for every doctor.',
  primary: { label: 'Book a demo', href: ROUTES.CONTACT },
  secondary: { label: 'Start free trial', href: TRIAL_HREF },
  strip: [
    { img: H_IMG.keys, title: 'ElthDoc', body: 'Scribe, chart, prescriptions', href: ROUTES.CLINICS },
    { img: H_IMG.heart, title: 'MyElth', body: 'Family records, reminders', href: ROUTES.PATIENTS },
    { img: H_IMG.shield, title: 'Consent on every read', body: 'Logged, visible to patients', href: ROUTES.TRUST },
  ],
}

export const H_MARQUEE = {
  label: 'Live in 4 clinics across Karnataka',
  items: ['Scribe', 'Patient chart', 'Prescriptions', 'Reports and trends', 'Front desk and queue', 'WhatsApp follow-up', 'Ayurveda and allopathy', FACTS.abdmCertified ? 'ABDM integrated' : 'ABDM, in testing', 'Multi-site admin', 'MyElth app'],
}

// Statement: plain text with two inline image chips, revealed word by word.
export const H_STATEMENT = {
  seal: ['Built with the clinics', 'that use it.'],
  parts: [
    { text: 'Saple turns what the doctor says into a' },
    { chip: { img: H_IMG.keys, label: 'structured note' } },
    { text: ', keeps every visit, report and prescription in' },
    { chip: { img: H_IMG.orb, label: 'one record' } },
    { text: ', and carries that record home with the patient.' },
  ] as ({ text: string } | { chip: { img: string; label: string } })[],
}

// Serif proof numbers: the same facts as the enterprise proof bar and pricing.
export const H_PROOF = [
  { num: '4', label: 'Clinics live in Karnataka' },
  { num: '2', label: 'Systems of medicine, one timeline' },
  { num: '1 day', label: 'To set up, with our team on the phone' },
  { num: '14 days', label: 'Free trial, no card needed' },
]

export const H_PRODUCTS = {
  title: ['Two products.', 'One shared record.'],
  columns: [
    { name: 'ElthDoc', tone: 'violet' as const, href: ROUTES.CLINICS, rows: [
      { label: 'Scribe', href: ROUTES.CLINICS },
      { label: 'Patient chart', href: ROUTES.CLINICS },
      { label: 'Prescriptions', href: ROUTES.CLINICS },
      { label: 'Reports and trends', href: ROUTES.CLINICS },
      { label: 'Hospitals and groups', href: ROUTES.GROUPS },
    ] },
    { name: 'MyElth', tone: 'ink' as const, href: ROUTES.PATIENTS, rows: [
      { label: 'Visit notes and prescriptions', href: ROUTES.PATIENTS },
      { label: 'Old reports, one timeline', href: ROUTES.PATIENTS },
      { label: 'Family profiles', href: ROUTES.PATIENTS },
      { label: 'Reminders', href: ROUTES.PATIENTS },
      { label: 'Consent and access log', href: ROUTES.TRUST },
    ] },
  ],
}

export const H_OFFER = {
  title: 'See Saple on your own clinic’s day.',
  cta: { label: 'Book a demo', href: ROUTES.CONTACT },
  checks: ['Set up in a day', 'Our team on the phone while you start', '14 days free, no card needed', 'Ayurveda and allopathy, one timeline'],
}

export const H_STORIES = {
  eyebrow: 'The product',
  title: ['Different days.', 'The same one record.'],
  intro: 'Doctors judge software by its screens. Here are ours, with synthetic patients.',
  rows: [
    { tags: ['ElthDoc', 'Scribe'], title: 'Speak. Review. Sign.', body: 'Dictate during the consultation. A structured note is drafted for you to review, and nothing enters the record until you sign it.', cta: { label: 'See ElthDoc', href: ROUTES.CLINICS }, kind: 'wide' as const, img: H_IMG.scribe, alt: 'ElthDoc scribe: transcript on the left, drafted note on the right' },
    { tags: ['MyElth', 'Patients'], title: 'The family’s record, at home.', body: 'Prescriptions, reports and reminders for everyone in the family, with a log of every clinic that looked.', cta: { label: 'See MyElth', href: ROUTES.PATIENTS }, kind: 'phones' as const, img: H_IMG.myelth, img2: H_IMG.access, alt: 'MyElth app: family records and the access log' },
    { tags: ['ElthDoc', 'Hospitals and groups'], title: 'One record across every site.', body: 'Each site gets its own front desk and queue; you get one admin view of activity and follow-ups due across all of them.', cta: { label: 'For hospitals and groups', href: ROUTES.GROUPS }, kind: 'wide' as const, img: H_IMG.admin, alt: 'ElthDoc admin view across three sites' },
  ],
}

export const H_WHY = {
  eyebrow: 'Why clinics choose Saple',
  title: ['Six reasons,', 'no small print.'],
  items: [
    { img: H_IMG.keys, title: 'Speak, don’t type', body: 'The scribe drafts the note. You review it and sign.' },
    { img: H_IMG.heart, title: 'Ayurveda and allopathy', body: 'Both systems of medicine in one patient timeline.' },
    { img: H_IMG.shield, title: 'Consent on every read', body: 'Checked on our servers every time a record is opened.' },
    { img: H_IMG.orb, title: 'One record across sites', body: 'A patient arrives at your next site with their history.' },
    { img: H_IMG.capsule, title: 'Prescriptions with context', body: 'Your formulary and the patient’s history beside you.' },
    { img: H_IMG.s, title: 'Set up in a day', body: 'Our team stays on the phone while you start.' },
  ],
}

export const H_TRUST = {
  eyebrow: 'Trust',
  title: 'Health records belong',
  accent: 'to patients.',
  body: E_GOVERNANCE.intro,
  status: E_GOVERNANCE.status,
  link: E_GOVERNANCE.link,
}

export const H_CTA = {
  title: HOME_CTA.title,
  body: HOME_CTA.body,
  primary: { label: 'Start free trial', href: TRIAL_HREF },
  secondary: { label: 'Book a demo', href: ROUTES.CONTACT },
}
