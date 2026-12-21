import { FACTS, SECURITY_EMAIL } from '@config/facts'
import type { ScreenRowItem } from '@components/site/blocks'

// Copy for the clinics, patients, trust, about, contact and groups pages,
// from the brief. Lines that depend on an unconfirmed fact read it from
// src/config/facts.ts.

// ─── For clinics ────────────────────────────────────────────────────────────
export const CLINICS_HERO = {
  eyebrow: 'ElthDoc for clinics and doctors',
  title: 'Built for the doctor who also runs the front desk.',
  sub: 'ElthDoc handles the clinic from check-in to follow-up, so a small team — or one doctor on her own — can see more patients without more paperwork.',
}

export const CLINICS_ROWS: ScreenRowItem[] = [
  { label: 'Check-in', title: 'Find anyone in seconds', body: "Search by mobile number. Register a new patient in under a minute, or see a returning patient's last visit before you call them in.", screen: 'lookup' },
  { label: 'The chart', title: 'Everything before you start', body: "Visits grouped by episode, reports and trends on one page, and results outside the lab's range shown first.", screen: 'chart' },
  { label: 'Scribe', title: 'Speak; we draft', body: 'Dictate during the consultation in your own words. Saple drafts a structured note, and nothing is saved until you review and sign it.', screen: 'scribe' },
  { label: 'Prescriptions', title: 'Prescribe the way you practise', body: "Structured prescriptions, a formulary for your system of medicine, and the patient's history beside you.", screen: 'prescription' },
  { label: 'Reports', title: 'Every report in one place', body: "Drag in reports from your computer or WhatsApp. Saple sorts them, reads the values and adds them to the patient's trends.", screen: 'reports' },
  { label: 'Follow-up', title: 'Nobody slips through', body: 'Book the next visit before the patient leaves, and send the reminder from your own WhatsApp in one click.', screen: 'followup' },
  { label: 'Ayurveda', title: 'Ayurveda as a first-class practice', body: 'Dashavidha Pariksha, anupana and aushadha kala as structured fields, and NAMASTE codes built in.', screen: 'ayurveda' },
]

export const CLINICS_CTA = {
  title: 'Set up in a day.',
  body: 'We import your existing patient list, set up your formulary and stay on the phone through your first clinic day.',
}

// ─── For patients ───────────────────────────────────────────────────────────
export const PATIENTS_HERO = {
  eyebrow: 'MyElth for patients and families',
  title: "Your family's health, in one place.",
  sub: 'MyElth keeps your prescriptions, reports and visit notes from your clinic — and the reports you already have — for everyone in your family.',
}

export const PATIENTS_SECTIONS = [
  { title: 'Everything from your visit.', body: "Your prescription and the doctor's notes appear after each visit, so you never have to ask the clinic for a copy." },
  { title: 'Bring your old reports.', body: 'Photograph or upload lab reports, scans and discharge papers. MyElth sorts them and shows how your results change over time.' },
  { title: 'See which results are outside the usual range.', body: 'Each result is shown against the range printed by the lab, so you can see what to ask your doctor about. MyElth does not diagnose or give medical advice.' },
  { title: 'For the whole family.', body: 'Add your parents or children, and keep their records alongside yours. Every adult approves their own account.' },
  { title: 'You decide who sees it.', body: 'Your clinic sees what it created. Anything else is shared only when you allow it, and you can see who looked and withdraw access at any time.' },
  { title: 'Reminders that help.', body: "Medicine and follow-up reminders, so a missed visit doesn't become a missed month." },
]

export const PATIENTS_FAQ = [
  { q: 'Is it free?', a: 'Yes, MyElth is free for patients of clinics that use Saple.' },
  { q: 'Who can see my records?', a: 'Only you, the people you add, and the clinics you allow.' },
  ...(FACTS.dataStoredInIndia ? [{ q: 'Where is my data kept?', a: 'In India.' }] : []),
  { q: 'Can I delete my data?', a: FACTS.email ? `Yes, from the app or by writing to ${FACTS.email}.` : 'Yes, from the app.' },
]

export const PATIENTS_FOOTNOTE = 'MyElth is not a substitute for medical advice. Always discuss your results with your doctor.'

// ─── Privacy and trust ──────────────────────────────────────────────────────
export const TRUST_HERO = {
  eyebrow: 'Privacy and trust',
  title: 'How we look after health data.',
  sub: 'Health records belong to patients. Clinics are trusted with them. We build Saple so that both can see exactly who has looked at what.',
}

const whereData = FACTS.dataStoredInIndia
  ? `Health data is stored in India${FACTS.dataStorageProvider ? `, with ${FACTS.dataStorageProvider}` : ''}.`
  : 'We are moving health-data storage to India. We will name the provider and region here once the move is complete.'

const abdm = FACTS.abdmCertified
  ? 'Saple is integrated with the Ayushman Bharat Digital Mission so records can move between providers with the patient\'s consent.'
  : 'Saple is integrated with the Ayushman Bharat Digital Mission so records can move between providers with the patient\'s consent. The integration is in testing and is not yet certified for production.'

export const TRUST_SECTIONS = [
  { title: 'Consent on every read.', body: 'A clinic sees the records it created. Records from anywhere else stay hidden until the patient grants access, for a set purpose and a set period. The check happens on our servers every time a record is opened, not just in the screen.' },
  { title: 'A log the patient can see.', body: 'Every time a record is opened, it is logged, and the patient can see the log in MyElth.' },
  { title: 'The doctor approves.', body: "Saple's AI drafts notes and summaries. Nothing enters the clinical record until the doctor reviews and signs it, and the AI never orders a test or prescribes." },
  { title: 'Where your data lives.', body: whereData },
  { title: 'Deleting data.', body: 'A patient can ask for their data to be deleted, from the app or by email. We record every deletion so we can show it was done.' },
  { title: 'ABDM.', body: abdm },
  { title: 'DPDP Act.', body: 'We are building to the Digital Personal Data Protection Act and its rules, which apply in full from May 2027.' },
  ...(SECURITY_EMAIL ? [{
    title: 'Reporting a problem.',
    body: `Write to ${SECURITY_EMAIL}${FACTS.securityReplyTime ? ` and we reply within ${FACTS.securityReplyTime}` : ''}.`,
  }] : []),
]

// ─── About ──────────────────────────────────────────────────────────────────
export const ABOUT_HERO = {
  eyebrow: 'About Saple AI',
  title: 'Built in Bengaluru, with the clinics that use it.',
}

export const ABOUT_BODY =
  "Saple AI is made by Monobot Agentic Automations LLP. We started with a simple observation: the patient's story is told again at every visit, to every doctor, and still gets lost. So we built one record that follows the patient — and tools that make the doctor's day lighter rather than longer. We build alongside the clinics that use Saple, and most of what is in the product came from a doctor telling us what got in the way."

// ─── Contact ────────────────────────────────────────────────────────────────
export const CONTACT_HERO = {
  eyebrow: 'Contact',
  title: 'Talk to us.',
  sub: 'We reply within one working day, usually on WhatsApp if you leave a number.',
}

// ─── Hospitals and groups ───────────────────────────────────────────────────
export const GROUPS_HERO = {
  eyebrow: 'Hospitals and clinic groups',
  title: 'One record across every doctor and every site.',
  sub: 'For hospitals and groups with more doctors, or more than one site. The same product as our clinics use, with a front desk and queue for each site and an admin view across all of them.',
}

export const GROUPS_POINTS = [
  { title: 'Every site, one patient record.', body: 'A patient seen at one of your sites arrives at the next with their visits, reports and prescriptions already there.' },
  { title: 'Front desk and queue.', body: 'Check-in, registration and the day\'s queue for each site.' },
  { title: 'Multi-site and admin view.', body: 'See activity and follow-ups due across your sites in one place.' },
  { title: 'The full product for every doctor.', body: 'Scribe, the patient chart, reports and trends, Ayurveda and allopathy, and WhatsApp follow-up reminders.' },
  { title: 'Free for your patients.', body: 'Patients and their families use MyElth at no cost.' },
  { title: 'Consent on every read.', body: 'Records from outside your organisation stay hidden until the patient grants access, and every access is logged.' },
]

export const GROUPS_CTA = {
  title: 'Talk to us about your sites.',
  body: 'Group plans start from ₹8,000 a month. Tell us how many doctors and sites you have, and we will plan the set-up with you.',
}
