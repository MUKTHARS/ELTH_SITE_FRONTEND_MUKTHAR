import { FACTS, TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'
import { PLANS } from './pricing'
import { HOME_CTA } from './home'
import { CLOSING_LINE } from './products'

// Copy for the enterprise design (homepage, header and footer).
// Every claim here is one the site already makes elsewhere; lines that
// depend on an unconfirmed fact read it from src/config/facts.ts.

// ─── Header ─────────────────────────────────────────────────────────────────
export const UTILITY_BAR = {
  lead: 'For hospitals and clinic groups:',
  text: 'one record across every site.',
  link: { label: 'See how', href: ROUTES.GROUPS },
  app: FACTS.appStoreUrl || FACTS.playStoreUrl ? { label: 'Get the MyElth app', href: ROUTES.PATIENTS } : null,
  email: FACTS.email,
}

export type MegaItem = { title: string; body: string; href: string; tag?: { label: string; tone: 'doc' | 'my' } }
export type MenuEntry = { label: string; href: string; mega?: MegaItem[] }

export const ENTERPRISE_MENU: MenuEntry[] = [
  {
    label: 'ElthDoc',
    href: ROUTES.CLINICS,
    mega: [
      { title: 'For clinics and doctors', body: 'Check-in to follow-up for one doctor or a small team at one site.', href: ROUTES.CLINICS, tag: { label: 'ElthDoc', tone: 'doc' } },
      { title: 'For hospitals and groups', body: 'More doctors or more sites, one record, an admin view across all of them.', href: ROUTES.GROUPS, tag: { label: 'ElthDoc', tone: 'doc' } },
    ],
  },
  {
    label: 'MyElth',
    href: ROUTES.PATIENTS,
    mega: [
      { title: 'For patients and families', body: 'Prescriptions, reports and visit notes for everyone in your family.', href: ROUTES.PATIENTS, tag: { label: 'MyElth', tone: 'my' } },
      // { title: 'The MyElth story', body: 'Follow one family through the app, from the first visit to sharing a report.', href: ROUTES.MYELTH_STORY, tag: { label: 'MyElth', tone: 'my' } },
    ],
  },
  { label: 'Pricing', href: ROUTES.PRICING },
  { label: 'Trust', href: ROUTES.TRUST },
  { label: 'About', href: ROUTES.ABOUT },
]

export const HEADER_CTAS = {
  secondary: { label: 'Start free trial', href: TRIAL_HREF },
  primary: { label: 'Book a demo', href: ROUTES.CONTACT },
}

// ─── Hero ───────────────────────────────────────────────────────────────────
export const E_HERO = {
  badge: 'Care continuity',
  eyebrow: 'ElthDoc · MyElth, by Saple AI',
  titleLead: 'From managing the encounter to',
  titleAccent: 'connecting the care journey.',
  lead: 'Saple turns what the doctor says into a structured note, keeps every visit, report and prescription in one record, and carries that record home with the patient.',
  primary: { label: 'Book a demo', href: ROUTES.CONTACT },
  secondary: { label: 'Start a 14-day free trial', href: TRIAL_HREF },
  checks: ['No card needed', 'Set up in a day', 'Free for patients'],
}

export const E_PROOF = [
  { value: '4 clinics', label: 'live in Karnataka' },
  { value: '2 systems', label: 'Ayurveda and allopathy on one platform' },
  { value: 'Every read', label: 'checked for consent and logged' },
  { value: '1 day', label: 'to set up, with our team on the phone' },
]

// ─── Platform ───────────────────────────────────────────────────────────────
export const E_PLATFORM = {
  eyebrow: 'The platform',
  title: 'Two products. One shared health record.',
  intro: 'ElthDoc runs the clinic. MyElth goes home with the patient. Underneath both is one record, so what happens in the consultation reaches the patient, and what the patient chooses to share reaches the doctor.',
  products: [
    {
      tone: 'doc' as const,
      audience: 'For doctors, clinics and hospitals',
      name: 'ElthDoc',
      line: 'Doctor dictates. Saple structures.',
      chips: ['Scribe', 'Patient chart', 'Prescriptions', 'Reports and trends', 'Front desk and queue', 'WhatsApp follow-up', 'Multi-site admin'],
      href: ROUTES.CLINICS,
    },
    {
      tone: 'my' as const,
      audience: 'For patients and families',
      name: 'MyElth',
      line: 'Your health record. Your control. Share with trust.',
      chips: ['Visit notes', 'Prescriptions', 'Old reports', 'Family profiles', 'Reminders', 'Consent and access log'],
      href: ROUTES.PATIENTS,
    },
  ],
  flow: {
    down: 'Prescriptions, notes and reminders reach the patient',
    up: 'Consent and shared reports reach the doctor',
  },
  layer: {
    eyebrow: 'Saple AI',
    title: 'Shared health record',
    items: [
      { title: 'One timeline', body: 'Every visit, report and prescription' },
      { title: 'Consent engine', body: 'Checked on our servers, on every read' },
      { title: 'Access log', body: 'Visible to the patient in MyElth' },
      { title: 'ABDM', body: FACTS.abdmCertified ? 'Integrated' : 'Integrated, in testing' },
    ],
  },
}

// ─── Modules ────────────────────────────────────────────────────────────────
export type ModuleIcon = 'mic' | 'pulse' | 'file' | 'pill' | 'users' | 'chat' | 'phone' | 'grid'

export const E_MODULES: { eyebrow: string; title: string; intro: string; items: { icon: ModuleIcon; title: string; body: string; product: 'ElthDoc' | 'MyElth' }[] } = {
  eyebrow: 'Modules',
  title: 'Everything a clinic runs on, in one system.',
  intro: 'Every plan includes every module. Plans differ by size, not by what is locked away.',
  items: [
    { icon: 'mic',   title: 'Scribe',               body: 'Speak during the consultation. A structured note is drafted for you to sign.', product: 'ElthDoc' },
    { icon: 'pulse', title: 'Patient chart',        body: "Visits grouped by episode, with results outside the lab's range first.", product: 'ElthDoc' },
    { icon: 'file',  title: 'Reports and trends',   body: 'Drag in reports. Saple reads the values and adds them to trends.', product: 'ElthDoc' },
    { icon: 'pill',  title: 'Prescriptions',        body: "Structured, with your formulary and the patient's history beside you.", product: 'ElthDoc' },
    { icon: 'users', title: 'Front desk and queue', body: "Find anyone by mobile number and run the day's queue.", product: 'ElthDoc' },
    { icon: 'chat',  title: 'WhatsApp follow-up',   body: 'Book the next visit and send the reminder in one click.', product: 'ElthDoc' },
    { icon: 'phone', title: 'MyElth app',           body: 'Records, reminders and consent for the whole family. Free for patients.', product: 'MyElth' },
    { icon: 'grid',  title: 'Multi-site admin',     body: 'Activity and follow-ups due across every site, in one view.', product: 'ElthDoc' },
  ],
}

// ─── Workflow ───────────────────────────────────────────────────────────────
export type WorkflowScreen = 'desk' | 'chart' | 'scribe' | 'rx' | 'followup'

export const E_WORKFLOW: { eyebrow: string; title: string; steps: { title: string; body: string; screen: WorkflowScreen }[] } = {
  eyebrow: 'One visit, end to end',
  title: 'From the front desk to the follow-up.',
  steps: [
    { title: 'Find the patient',  body: 'Search by mobile number and see the last visit before you call them in.', screen: 'desk' },
    { title: 'Arrive prepared',   body: 'Past visits, reports and trends on one page.', screen: 'chart' },
    { title: "Speak, don't type", body: 'Dictate. Review the drafted note. Sign.', screen: 'scribe' },
    { title: 'Prescribe',         body: 'Structured prescriptions with your formulary.', screen: 'rx' },
    { title: 'Follow up',         body: 'The reminder goes out on WhatsApp, and the record reaches MyElth.', screen: 'followup' },
  ],
}

// ─── Systems of medicine ────────────────────────────────────────────────────
export const E_SYSTEMS = {
  eyebrow: 'Every system of medicine',
  title: 'Ayurveda and allopathy, in one patient timeline.',
  body: 'Saple records the system of medicine on every visit. An Ayurvedic consultation is captured as one, with Dashavidha Pariksha, anupana and aushadha kala as structured fields and NAMASTE codes mapped to ICD-11 where a mapping exists.',
  timeline: [
    { date: '12 NOV', title: 'Diabetes follow-up',     kind: 'Allopathy' as const, body: 'HbA1c reviewed. Metformin continued.' },
    { date: '28 OCT', title: 'Amavata consultation',   kind: 'Ayurveda' as const,  body: 'Dashavidha Pariksha recorded. Aushadha kala: before food.' },
    { date: '02 OCT', title: 'Lab report uploaded',    kind: 'Report' as const,    body: 'HbA1c, lipid profile. Added to trends.' },
    { date: '14 SEP', title: 'Amavata review',         kind: 'Ayurveda' as const,  body: 'Anupana: warm water.' },
  ],
}

// ─── Hospitals and groups ───────────────────────────────────────────────────
export const E_ENTERPRISE = {
  eyebrow: 'ElthDoc for hospitals and clinic groups',
  title: 'One record across every doctor and every site.',
  body: 'A patient seen at one of your sites arrives at the next with their visits, reports and prescriptions already there. Each site gets its own front desk and queue, and you get one admin view across all of them.',
  cta: { label: 'Talk to us about your sites', href: ROUTES.CONTACT },
  spec: [
    { k: 'Sites',      v: 'As many as you run, one patient record' },
    { k: 'Doctors',    v: 'The full product for every doctor' },
    { k: 'Front desk', v: 'Check-in, registration and queue for each site' },
    { k: 'Admin view', v: 'Activity and follow-ups due, across sites' },
    { k: 'Patients',   v: 'MyElth for patients and families, at no cost to them' },
    { k: 'Your data',  v: 'Export every record whenever you want' },
    { k: 'Pricing',    v: PLANS[2].price },
  ],
}

// ─── Trust and governance ───────────────────────────────────────────────────
export const E_GOVERNANCE = {
  eyebrow: 'Trust and governance',
  title: 'Health records belong to patients.',
  intro: 'Clinics are trusted with them. We build Saple so that both can see exactly who has looked at what.',
  items: [
    { key: 'consent.check()', title: 'Consent on every read',   body: 'Records from elsewhere stay hidden until the patient grants access, for a set purpose and period. The check runs on our servers every time.' },
    { key: 'access.log',      title: 'A log the patient can see', body: 'Every time a record is opened, it is logged, and the patient sees the log in MyElth.' },
    { key: 'doctor.sign()',   title: 'The doctor approves',     body: 'AI drafts notes and summaries. Nothing enters the record until the doctor signs it, and the AI never prescribes.' },
    { key: 'record.delete()', title: 'Deletion on request',     body: 'Patients can ask for deletion from the app or by email, and every deletion is recorded.' },
    { key: 'export.all()',    title: 'Your data, portable',     body: 'Clinics can export every record. We delete after export if asked.' },
    { key: 'dpdp.2023',       title: 'DPDP Act',                body: 'Being built to the Digital Personal Data Protection Act and its rules, which apply in full from May 2027.' },
  ],
  status: [
    { label: 'Consent on every read: live', live: true },
    { label: 'Patient-visible access log: live', live: true },
    { label: FACTS.abdmCertified ? 'ABDM integration: certified' : 'ABDM integration: in testing', live: FACTS.abdmCertified },
    { label: FACTS.dataStoredInIndia ? 'Health data stored in India' : 'Health data moving to India: in progress', live: FACTS.dataStoredInIndia },
  ],
  link: { label: 'How we handle health data', href: ROUTES.TRUST },
}

// ─── Closing ────────────────────────────────────────────────────────────────
export const E_CTA = {
  title: HOME_CTA.title,
  body: HOME_CTA.body,
  primary: { label: 'Start free trial', href: TRIAL_HREF },
  secondary: { label: 'Book a demo', href: ROUTES.CONTACT },
}

// ─── Footer ─────────────────────────────────────────────────────────────────
export const E_FOOTER = {
  blurb: 'ElthDoc and MyElth. One record for every patient. Less writing for every doctor.',
  closing: CLOSING_LINE.line,
  groups: [
    { title: 'ElthDoc', links: [{ label: 'For clinics', href: ROUTES.CLINICS }, { label: 'For hospitals and groups', href: ROUTES.GROUPS }, { label: 'Pricing', href: ROUTES.PRICING }] },
    { title: 'MyElth',  links: [{ label: 'For patients', href: ROUTES.PATIENTS }, { label: 'The MyElth story', href: ROUTES.MYELTH_STORY }] },
    { title: 'Company', links: [{ label: 'About', href: ROUTES.ABOUT }, { label: 'Trust', href: ROUTES.TRUST }, { label: 'Contact', href: ROUTES.CONTACT }] },
    { title: 'Legal',   links: [{ label: 'Privacy policy', href: ROUTES.PRIVACY }, { label: 'Terms', href: ROUTES.TERMS }, { label: 'Data processing agreement', href: ROUTES.DATA_PROCESSING }] },
  ],
}
