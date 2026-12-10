import { ABDM_LABEL, FACTS } from '@config/facts'
import type { ScreenKey } from '@config/facts'

// Home page copy, from the brief. Lines that depend on an unconfirmed fact
// (src/config/facts.ts) are left out until the fact is confirmed.

export const HOME_HERO = {
  eyebrow: 'For clinics and the families they care for',
  title: 'One record for every patient. Less writing for every doctor.',
  sub: 'Saple turns what you say in the consultation into a structured note, keeps every visit, report and prescription in one place, and makes sure the patient is not forgotten after they leave.',
  note: ['No card needed', 'Set up in a day', ...(FACTS.dataStoredInIndia ? ['Data stored in India'] : [])],
}

const [abdmStrong, ...abdmRest] = ABDM_LABEL.split(' ')

export const PROOF = [
  { strong: 'Live in four clinics', rest: 'in Karnataka' },
  { strong: 'Ayurveda and allopathy', rest: 'on one platform' },
  { strong: abdmStrong, rest: `for portable records ${abdmRest.join(' ')}`.trim() },
  ...(FACTS.dataStoredInIndia ? [{ strong: 'Data stored in India', rest: '' }] : []),
]

export const PROBLEM = {
  title: "The consultation ends. The work doesn't.",
  cards: [
    { title: 'Notes eat the day.', body: 'The doctor writes the same history again at every visit, often after the clinic closes.' },
    { title: 'History is scattered.', body: 'Reports arrive on WhatsApp, in paper folders and from other clinics, and none of it is in front of the doctor when the patient sits down.' },
    { title: 'Patients drift away.', body: "A follow-up is advised, nobody reminds anyone, and the patient comes back months later — or doesn't." },
  ],
}

export const ONE_VISIT: { title: string; steps: { title: string; body: string; screen: ScreenKey }[] } = {
  title: 'From the front desk to the follow-up, in one place.',
  steps: [
    { title: 'Find the patient.', body: 'Search by mobile number and see the last visit and the visit timeline before you start.', screen: 'lookup' },
    { title: 'Arrive prepared.', body: "Past visits, reports and trends on one page, with results outside the lab's range shown first.", screen: 'chart' },
    { title: "Speak, don't type.", body: 'Dictate during the consultation; Saple drafts a structured note for you to review and sign.', screen: 'scribe' },
    { title: 'Prescribe.', body: "Structured prescriptions, with your formulary and the patient's history alongside.", screen: 'prescription' },
    { title: 'Follow up.', body: 'Book the next visit and send the reminder from your own WhatsApp in one click.', screen: 'followup' },
  ],
}

export const SYSTEMS = {
  title: 'One record, whatever medicine you practise.',
  body: 'Most clinical software was built for allopathy and treats everything else as free text. Saple records the system of medicine on every visit, so an Ayurvedic consultation is captured as an Ayurvedic consultation — Dashavidha Pariksha, anupana, aushadha kala — and an allopathic visit as an allopathic one. Both sit in the same patient record, in the same timeline.',
  points: [
    { title: 'Ayurveda, built in.', body: 'NAMASTE morbidity codes, dual-coded to ICD-11 where a mapping exists.' },
    { title: 'Allopathy, built in.', body: 'Standard OPD notes, investigations and prescriptions.' },
    { title: 'More to come.', body: 'Unani, Siddha and Homeopathy are configuration on the same platform, not separate products.' },
  ],
}

export const FAMILIES = {
  title: 'The patient takes their record home.',
  body: 'With MyElth, patients and their families see their prescriptions, reports and visit notes, upload reports they already have, and decide who can see them. One record for the whole family, carried from clinic to clinic.',
  link: 'See MyElth',
}

export const PRIVACY_BRIEF = {
  title: 'Built for patient trust.',
  points: [
    { title: 'The patient decides.', body: 'Records from other clinics stay hidden until the patient grants access, and every access is logged.' },
    { title: 'The doctor signs.', body: 'Saple drafts; nothing reaches the record until the doctor approves it.' },
    FACTS.dataStoredInIndia
      ? { title: 'Stored in India.', body: 'Health data stays in India and can be deleted on request.' }
      : { title: 'Deleted on request.', body: 'A patient can ask for their data to be deleted, and we record every deletion.' },
  ],
  link: 'How we handle health data',
}

export const HOME_CTA = {
  title: 'Try it in your clinic this week.',
  body: 'Fourteen days free, set up in a day, with our team on the phone while you start.',
}
