import Image from 'next/image'
import type { ReactNode } from 'react'
import { FACTS, type ScreenKey } from '@config/facts'
import { HALO_BLUR } from '@/content/haloBlur'
import s from './Screens.module.scss'

// One product screen, by slot. When the team adds a real screenshot for the
// slot in src/config/facts.ts, that image is shown. Until then, the screen is
// drawn here with synthetic patients only (no real people or clinics).

const LABELS: Record<ScreenKey, string> = {
  lookup:       'ElthDoc patient lookup: search by mobile number, with the last visit and visit timeline',
  chart:        'ElthDoc patient chart: visits by episode, reports and trends, with results outside the lab range first',
  scribe:       'ElthDoc scribe: a structured note drafted from dictation, waiting for the doctor to review and sign',
  prescription: 'ElthDoc prescription screen with the formulary and the patient history alongside',
  reports:      'ElthDoc records tab: uploaded reports sorted, with values read into trends',
  followup:     'ElthDoc follow-up list with a Remind button for each patient',
  ayurveda:     'ElthDoc Ayurvedic note with Dashavidha Pariksha fields and NAMASTE coding',
  myelthHome:   'MyElth home screen for a family: prescriptions, reports and reminders',
  groupsAdmin:  'Saple admin view across clinic sites',
}

// Full app-window illustrations, in the same style as the homepage chart.
// Synthetic patients only. A real screenshot in FACTS.screenshots wins.
const ART: Partial<Record<ScreenKey, { src: string; w: number; h: number; phone?: boolean }>> = {
  lookup:       { src: '/images/halo/screen-lookup.webp',       w: 1440, h: 849 },
  chart:        { src: '/images/halo/screen-chart.webp',        w: 1440, h: 849 },
  scribe:       { src: '/images/halo/screen-scribe.webp',       w: 1440, h: 849 },
  prescription: { src: '/images/halo/screen-prescription.webp', w: 1440, h: 849 },
  reports:      { src: '/images/halo/screen-reports.webp',      w: 1440, h: 849 },
  followup:     { src: '/images/halo/screen-followup.webp',     w: 1440, h: 849 },
  ayurveda:     { src: '/images/halo/screen-ayurveda.webp',     w: 1440, h: 849 },
  groupsAdmin:  { src: '/images/halo/screen-admin.webp',        w: 1440, h: 849 },
  myelthHome:   { src: '/images/halo/ui-myelth.webp',           w: 780,  h: 1688, phone: true },
}

export default function ProductScreen({ screen, size = 'large' }: { screen: ScreenKey; size?: 'large' | 'small' }) {
  const shot = FACTS.screenshots[screen]
  const label = LABELS[screen]

  if (shot) {
    return (
      <div className={`${s.shot} ${size === 'small' ? s.small : ''}`}>
        <Image src={shot} alt={label} width={1200} height={800} sizes="(max-width: 1024px) 100vw, 50vw" className={s.shotImg} />
      </div>
    )
  }

  const art = ART[screen]
  if (art) {
    return (
      <div className={`${s.art} ${art.phone ? s.artPhone : ''} ${size === 'small' ? s.small : ''}`}>
        <Image src={art.src} alt={label} width={art.w} height={art.h} sizes="(max-width: 1024px) 100vw, 640px" className={s.shotImg} placeholder="blur" blurDataURL={HALO_BLUR[art.src]} />
      </div>
    )
  }

  if (screen === 'myelthHome') return <Phone label={label} size={size} />

  return (
    <div className={`${s.window} ${size === 'small' ? s.small : ''}`} role="img" aria-label={label}>
      <div className={s.bar} aria-hidden="true">
        <span className={s.app}>ElthDoc</span>
        <span className={s.clinic}>Sunrise Family Clinic, Mysuru</span>
      </div>
      <div className={s.body} aria-hidden="true">{DRAWN[screen]}</div>
    </div>
  )
}

// ─── Shared bits ────────────────────────────────────────────────────────────
function Patient() {
  return (
    <div className={s.patient}>
      <span className={s.avatar}>LR</span>
      <div>
        <div className={s.name}>Lakshmi Rao</div>
        <div className={s.meta}>58 · F · +91 ••••• •4821</div>
      </div>
    </div>
  )
}

function Row({ left, right, tone }: { left: ReactNode; right?: ReactNode; tone?: 'high' | 'ok' | 'muted' }) {
  return (
    <div className={`${s.row} ${tone ? s[tone] : ''}`}>
      <span>{left}</span>
      {right && <span className={s.right}>{right}</span>}
    </div>
  )
}

// ─── Drawn screens ──────────────────────────────────────────────────────────
const DRAWN: Record<Exclude<ScreenKey, 'myelthHome'>, ReactNode> = {
  lookup: (
    <>
      <div className={s.search}>98450 •••21</div>
      <div className={s.card}>
        <Patient />
        <div className={s.label}>Last visit</div>
        <Row left="12 Nov 2026 · Follow-up" right="Dr. Meera S." />
        <div className={s.label}>Visit timeline</div>
        <ul className={s.timeline}>
          <li><b>12 Nov</b> Type 2 diabetes · review</li>
          <li><b>14 Aug</b> Amavata · Ayurveda</li>
          <li><b>02 Mar</b> First visit</li>
        </ul>
      </div>
    </>
  ),

  chart: (
    <>
      <Patient />
      <div className={s.label}>Outside the lab&apos;s range</div>
      <Row tone="high" left="HbA1c" right="7.9 %  (4.0–5.6)" />
      <Row tone="high" left="Fasting glucose" right="142 mg/dL  (70–99)" />
      <div className={s.label}>Within range</div>
      <Row tone="ok" left="Creatinine" right="0.9 mg/dL" />
      <Row tone="ok" left="TSH" right="2.1 mIU/L" />
      <div className={s.label}>Episodes</div>
      <div className={s.chips}>
        <span>Diabetes · 4 visits</span>
        <span>Amavata · 2 visits</span>
      </div>
    </>
  ),

  scribe: (
    <>
      <div className={s.listening}><span className={s.dot} /> Listening · 02:14</div>
      <div className={s.card}>
        <div className={s.label}>Draft note</div>
        <Row left="Complaint" right="Tiredness, 3 weeks" />
        <Row left="History" right="Type 2 diabetes, 4 years" />
        <Row left="Findings" right="BP 132/84" />
        <Row left="Plan" right="Repeat HbA1c in 3 months" />
      </div>
      <div className={s.actionsRow}>
        <span className={s.draft}>Draft · not saved</span>
        <span className={s.btn}>Review and sign</span>
      </div>
    </>
  ),

  prescription: (
    <>
      <Patient />
      <div className={s.label}>Prescription</div>
      <div className={s.card}>
        <Row left={<><b>Metformin 500 mg</b> · tablet</>} right="1-0-1 · after food" />
        <Row left={<><b>Vitamin D3 60,000 IU</b></>} right="weekly · 8 weeks" />
      </div>
      <div className={s.label}>Alongside</div>
      <div className={s.chips}>
        <span>Allergies: none recorded</span>
        <span>Last HbA1c 7.9 %</span>
      </div>
    </>
  ),

  reports: (
    <>
      <div className={s.drop}>Drop a PDF or photo, or paste from WhatsApp</div>
      <div className={s.label}>Sorted</div>
      <Row left="CBC_Nov2026.pdf" right="Labs · 14 values read" />
      <Row left="Lipid profile.jpg" right="Labs · 6 values read" />
      <Row left="Discharge summary.pdf" right="Documents" />
      <div className={s.label}>Added to trends</div>
      <div className={s.chips}>
        <span>HbA1c</span><span>LDL</span><span>Haemoglobin</span>
      </div>
    </>
  ),

  followup: (
    <>
      <div className={s.label}>Follow-ups due this week</div>
      {[
        ['Lakshmi Rao', 'Thu 17 Dec'],
        ['Ravi Kumar', 'Fri 18 Dec'],
        ['Anjali Hegde', 'Sat 19 Dec'],
      ].map(([n, d]) => (
        <div key={n} className={s.followRow}>
          <span><b>{n}</b><br /><span className={s.meta}>{d}</span></span>
          <span className={s.btn}>Remind</span>
        </div>
      ))}
    </>
  ),

  ayurveda: (
    <>
      <Patient />
      <div className={s.label}>Dashavidha Pariksha</div>
      <Row left="Prakriti" right="Vata-Pitta" />
      <Row left="Vikriti" right="Vata" />
      <Row left="Agni" right="Manda" />
      <div className={s.label}>Aushadha</div>
      <Row left={<b>Simhanada Guggulu</b>} right="2 tab · twice daily" />
      <Row left="Anupana" right="Warm water" />
      <Row left="Aushadha kala" right="After food" />
      <div className={s.chips}>
        <span>NAMASTE: Amavata</span>
        <span>ICD-11: FA20 (mapped)</span>
      </div>
    </>
  ),

  groupsAdmin: (
    <>
      <div className={s.label}>Sites today</div>
      <Row left={<b>Jayanagar</b>} right="3 doctors · 41 visits" />
      <Row left={<b>Indiranagar</b>} right="2 doctors · 27 visits" />
      <Row left={<b>Mysuru Road</b>} right="1 doctor · 15 visits" />
      <div className={s.label}>Follow-ups due</div>
      <Row left="All sites" right="38 this week" />
    </>
  ),
}

// ─── MyElth phone ───────────────────────────────────────────────────────────
function Phone({ label, size }: { label: string; size: 'large' | 'small' }) {
  return (
    <div className={`${s.phone} ${size === 'small' ? s.small : ''}`} role="img" aria-label={label}>
      <div className={s.phoneScreen} aria-hidden="true">
        <div className={s.phoneTop}>
          <span className={s.app}>MyElth</span>
        </div>
        <div className={s.hello}>Hello, Ravi</div>
        <div className={s.chips}>
          <span className={s.chipOn}>Ravi</span><span>Amma</span><span>Appa</span>
        </div>
        <div className={s.label}>From your last visit</div>
        <div className={s.card}>
          <Row left={<b>Prescription</b>} right="12 Nov" />
          <Row left="Visit notes" right="12 Nov" />
        </div>
        <div className={s.label}>Results</div>
        <Row tone="high" left="HbA1c 7.9 %" right="above lab range" />
        <Row tone="ok" left="TSH 2.1" right="within range" />
        <div className={s.label}>Reminders</div>
        <Row left="Follow-up visit" right="Thu 17 Dec" />
        <Row tone="muted" left="Shared with" right="Sunrise Family Clinic" />
      </div>
    </div>
  )
}
