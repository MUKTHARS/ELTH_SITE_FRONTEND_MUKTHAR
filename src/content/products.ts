import { ABDM_LABEL } from '@config/facts'
import { ROUTES } from '@constants/routes'

// Copy for the two-product story: ElthDoc and MyElth, by Saple AI.
// Lines and pillars come from the Saple brochure. Every claim here matches
// what the rest of the site already says; nothing depends on an
// unconfirmed fact in src/config/facts.ts except the ABDM label.

export type ProductTag = 'ElthDoc' | 'MyElth' | 'ElthDoc → MyElth' | 'MyElth → ElthDoc' | 'Saple AI'

// ─── Two products, one record ───────────────────────────────────────────────
export const PRODUCT_PAIR = {
  eyebrow: 'Two products, one record',
  title: 'ElthDoc for the clinic. MyElth for the patient.',
  intro:
    'Both are made by Saple AI and share one patient record. What happens in the consultation reaches the patient, and what the patient chooses to share reaches the doctor.',
  products: [
    {
      name: 'ElthDoc',
      audience: 'For doctors and clinics',
      line: 'Doctor dictates. Saple structures.',
      points: [
        'Speak during the consultation; a structured note is drafted for you to sign.',
        'Past visits, reports and trends on one page before the patient sits down.',
        'The next visit booked, and the reminder sent from your own WhatsApp.',
      ],
      link: { label: 'See ElthDoc', href: ROUTES.CLINICS },
    },
    {
      name: 'MyElth',
      audience: 'For patients and families',
      line: 'Your health record. Your control. Share with trust.',
      points: [
        'Prescriptions and visit notes appear after every visit.',
        'Old reports uploaded and lined up by date, for the whole family.',
        'Records from other clinics shared only when you allow it.',
      ],
      link: { label: 'See MyElth', href: ROUTES.PATIENTS },
    },
  ],
  flow: {
    centre: 'One patient record',
    toPatient: 'Prescriptions, notes and reminders',
    toDoctor: 'Consent, and the reports the patient shares',
  },
  by: 'by Saple AI',
}

// ─── Six pillars ────────────────────────────────────────────────────────────
export const PILLARS: { eyebrow: string; title: string; items: { title: string; body: string; tag: ProductTag }[] } = {
  eyebrow: 'What Saple stands for',
  title: 'Six ideas behind ElthDoc and MyElth.',
  items: [
    {
      title: 'Doctor dictates. Saple structures.',
      body: 'Speak in your own words. Saple drafts the note, and nothing is saved until you review and sign it.',
      tag: 'ElthDoc',
    },
    {
      title: 'Complete patient history at your fingertips.',
      body: "Visits, reports and prescriptions on one page, with results outside the lab's range shown first.",
      tag: 'ElthDoc',
    },
    {
      title: 'Relevant history follows the patient.',
      body: 'The patient carries their record from clinic to clinic, alongside the rest of their family.',
      tag: 'MyElth',
    },
    {
      title: 'Consent-based clinical context.',
      body: 'Records from elsewhere reach the doctor only when the patient grants access, and every access is logged.',
      tag: 'MyElth → ElthDoc',
    },
    {
      title: "Care doesn't end when the patient leaves.",
      body: 'The next visit is booked before they go, and the reminder arrives on WhatsApp.',
      tag: 'ElthDoc → MyElth',
    },
    {
      title: "Built for India's digital health ecosystem.",
      body: `${ABDM_LABEL}. Ayurveda and allopathy on one platform, with NAMASTE codes. Being built to the DPDP Act.`,
      tag: 'Saple AI',
    },
  ],
}

// ─── One patient, both apps ─────────────────────────────────────────────────
// Same made-up family as the MyElth story page (src/components/story).
export const JOURNEY: { eyebrow: string; title: string; intro: string; steps: { when: string; title: string; body: string; tag: ProductTag }[] } = {
  eyebrow: 'One patient, both apps',
  title: 'How the record follows Lakshmi.',
  intro: 'An example with a made-up family: Lakshmi, 58, and her son Arjun, who looks after her reports.',
  steps: [
    {
      when: 'At the clinic',
      title: 'Her doctor arrives prepared.',
      body: 'Past visits and reports are on one page before Lakshmi sits down. The doctor dictates, reviews the drafted note and signs it.',
      tag: 'ElthDoc',
    },
    {
      when: 'On the way home',
      title: 'The prescription is already there.',
      body: 'Her prescription and visit notes appear in MyElth. Arjun sees them on his phone too.',
      tag: 'ElthDoc → MyElth',
    },
    {
      when: 'That evening',
      title: 'The old folder, sorted.',
      body: 'Arjun photographs her old reports. They line up by date beside the new ones.',
      tag: 'MyElth',
    },
    {
      when: 'Two weeks later',
      title: 'Nobody forgets the follow-up.',
      body: 'The reminder for her next visit arrives on WhatsApp, and she comes back on time.',
      tag: 'ElthDoc → MyElth',
    },
    {
      when: 'A new specialist',
      title: 'Her history, with her permission.',
      body: 'At another clinic, Lakshmi grants access for the visit. Her history is there, the access is logged in MyElth, and she can withdraw it.',
      tag: 'MyElth → ElthDoc',
    },
  ],
}

// ─── Closing line ───────────────────────────────────────────────────────────
export const CLOSING_LINE = {
  line: 'Connecting every patient journey. Continuity in every care.',
  by: 'ElthDoc · MyElth — by Saple AI',
}
