import { PATIENTS_HERO, PATIENTS_SECTIONS, PATIENTS_FAQ, PATIENTS_FOOTNOTE } from '@/content/pages'
import type { StationId } from './store'

// Text for the MyElth story page. Each feature's heading and body are the
// brief's patients-page copy, word for word. The story line under each one
// follows one made-up family: Lakshmi Rao (Amma, 58), her husband (Appa),
// her son Arjun, and Arjun's daughter Meera. No medical claims.

export const STORY_INTRO = {
  name: 'MyElth',
  line: 'Amma is 58. Her reports are in a folder, on WhatsApp and in a drawer. Arjun looks after all of it.',
  enter: 'Scroll to begin',
}

export type Chapter = { id: StationId; vh: number; kicker: string; title: string; body: string; story?: string }

const [visit, reports, range, family, consent, reminders] = PATIENTS_SECTIONS

export const HERO = { ...PATIENTS_HERO, story: STORY_INTRO.line }

export const CHAPTERS: Chapter[] = [
  { id: 'visit', vh: 200, kicker: 'Chapter 1 · The visit', ...visit,
    story: 'Amma sees her doctor at Sunrise Family Clinic in Mysuru. Afterwards, the prescription is already in MyElth.' },
  { id: 'reports', vh: 220, kicker: 'Chapter 2 · The old folder', ...reports,
    story: 'Arjun photographs six old reports from a lab, a hospital and two clinics. They line up by date.' },
  { id: 'range', vh: 220, kicker: 'Chapter 3 · The numbers', ...range,
    story: "One fasting glucose result sits above the lab's printed range. Arjun notes it to ask the doctor." },
  { id: 'family', vh: 200, kicker: 'Chapter 4 · Everyone', ...family,
    story: "Appa joins next and approves his own account. Meera's records sit alongside Arjun's." },
  { id: 'consent', vh: 240, kicker: 'Chapter 5 · Who sees what', ...consent,
    story: 'Amma shares her records with a specialist for one visit, then withdraws access. Every look is in the log.' },
  { id: 'reminders', vh: 200, kicker: 'Chapter 6 · The follow-up', ...reminders,
    story: 'This time the follow-up on the 12th has a reminder, and so do her evening medicines.' },
]

export const END = {
  kicker: 'One family, one record',
  title: PATIENTS_HERO.title,
  body: PATIENTS_HERO.sub,
  faq: PATIENTS_FAQ,
  footnote: PATIENTS_FOOTNOTE,
}
