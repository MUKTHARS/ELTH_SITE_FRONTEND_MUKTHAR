import type { WorkflowScreen } from '@/content/enterprise'
import styles from './Enterprise.module.scss'

// Drawn product screens for the enterprise homepage. Synthetic patient data
// only (the same made-up family as the MyElth story page).

const WAVE = [10, 20, 14, 24, 12, 18, 22, 10, 16, 20]

export function Wave({ bars = WAVE }: { bars?: number[] }) {
  return (
    <div className={styles.wave} aria-hidden="true">
      {bars.map((h, i) => (
        <i key={i} style={{ height: h, animationDelay: `${i * 0.1}s` }} />
      ))}
    </div>
  )
}

function Row({ k, v, hi }: { k: string; v: string; hi?: boolean }) {
  return (
    <div className={`${styles.rowv} ${hi ? styles.rowvHi : ''}`}>
      <span>{k}</span><span>{v}</span>
    </div>
  )
}

function Bar({ title, meta }: { title: string; meta: string }) {
  return (
    <div className={styles.winBar}><b>{title}</b><span>{meta}</span></div>
  )
}

// ─── Hero composite: ElthDoc chart, scribe and the MyElth phone ─────────────
export function HeroComposite() {
  return (
    <div className={styles.composite} aria-hidden="true">
      <div className={`${styles.win} ${styles.wMain}`}>
        <Bar title="ElthDoc" meta="Sunrise Family Clinic, Mysuru" />
        <div className={styles.winBody}>
          <div className={styles.pt}>
            <div className={styles.av}>LR</div>
            <div><b>Lakshmi Rao</b><small>58 · F · 4 visits · Diabetes</small></div>
          </div>
          <div className={styles.lbl}>Outside the lab&apos;s range</div>
          <Row k="HbA1c" v="7.9 % (4.0–5.6)" hi />
          <Row k="Fasting glucose" v="142 mg/dL (70–99)" hi />
          <div className={styles.lbl}>Within range</div>
          <Row k="Creatinine" v="0.9 mg/dL" />
          <Row k="TSH" v="2.1 mIU/L" />
        </div>
      </div>

      <div className={`${styles.win} ${styles.wScribe}`}>
        <Bar title="Scribe" meta="● Listening" />
        <div className={styles.winBody}>
          <Wave />
          <div className={styles.note}>
            <b>Complaint:</b> Tiredness for 2 weeks.<br />
            <b>History:</b> Type 2 diabetes, 6 yrs.<br />
            <b>Plan:</b> Repeat HbA1c in 3 months.<br />
            <span className={styles.muted}>Draft · awaiting doctor&apos;s signature</span>
          </div>
        </div>
      </div>

      <div className={styles.phone}>
        <div className={styles.screen}>
          <h4>MyElth</h4><small>Lakshmi&apos;s records</small>
          <div className={styles.mCard}><b>New prescription</b>Sunrise Family Clinic · today</div>
          <div className={styles.mCard}><b>Follow-up</b>Thursday, 10:30 am</div>
          <div className={`${styles.mCard} ${styles.consent}`}>
            <div><b>Dr. Iyer, City Clinic</b>Access for 30 days</div>
            <span className={styles.toggle} />
          </div>
          <div className={styles.mCard}><b>6 reports</b>Sorted by date</div>
        </div>
      </div>
    </div>
  )
}

// ─── Workflow screens ───────────────────────────────────────────────────────
export function WorkflowPanel({ screen }: { screen: WorkflowScreen }) {
  switch (screen) {
    case 'desk':
      return (
        <>
          <Bar title="Front desk" meta="Today · 14 in queue" />
          <div className={styles.winBody}>
            <div className={styles.search}>⌕ 98450 •••••</div>
            <div className={styles.lbl}>Match</div>
            <div className={`${styles.pt} ${styles.ptBox}`}>
              <div className={styles.av}>LR</div>
              <div><b>Lakshmi Rao</b><small>Last visit 12 Nov · Diabetes · Dr. Shetty</small></div>
            </div>
            <div className={styles.lbl}>Queue</div>
            <Row k="Token 08 · Lakshmi Rao" v="Checked in 10:12" />
            <Row k="Token 09 · Ravi K." v="Waiting" />
            <Row k="Token 10 · New patient" v="Registering" />
          </div>
        </>
      )
    case 'chart':
      return (
        <>
          <Bar title="Patient chart" meta="Lakshmi Rao" />
          <div className={styles.winBody}>
            <div className={styles.grid2}>
              <div>
                <div className={styles.lbl}>Outside range</div>
                <Row k="HbA1c" v="7.9 %" hi />
                <Row k="Fasting glucose" v="142" hi />
              </div>
              <div>
                <div className={styles.lbl}>Episodes</div>
                <Row k="Diabetes" v="4 visits" />
                <Row k="Amavata" v="2 visits" />
              </div>
            </div>
            <div className={styles.lbl}>Timeline</div>
            <Row k="12 Nov · Follow-up · Metformin 500 mg" v="Dr. Shetty" />
            <Row k="02 Oct · Lab report · HbA1c, lipid profile" v="Uploaded" />
          </div>
        </>
      )
    case 'scribe':
      return (
        <>
          <Bar title="Scribe" meta="● Listening" />
          <div className={styles.winBody}>
            <Wave bars={[12, 22, 16, 26, 12, 20, 24, 14]} />
            <div className={styles.note}>
              <b>Complaint:</b> Tiredness for two weeks, no fever.<br />
              <b>History:</b> Type 2 diabetes for six years, on metformin.<br />
              <b>Examination:</b> BP 132/84.<br />
              <b>Plan:</b> Continue metformin. Repeat HbA1c in three months.
            </div>
            <div className={styles.panelActions}>
              <span className={`${styles.btn} ${styles.btnDark} ${styles.btnSm}`}>Review and sign</span>
              <span className={`${styles.btn} ${styles.btnLine} ${styles.btnSm}`}>Edit</span>
            </div>
          </div>
        </>
      )
    case 'rx':
      return (
        <>
          <Bar title="Prescription" meta="Lakshmi Rao" />
          <div className={styles.winBody}>
            <div className={`${styles.rx} ${styles.rxHead}`}><span>Medicine</span><span>Dose</span><span>Duration</span></div>
            <div className={styles.rx}><span>Metformin 500 mg</span><span>1-0-1</span><span>90 days</span></div>
            <div className={styles.rx}><span>Vitamin D3 60k</span><span>Weekly</span><span>8 weeks</span></div>
            <div className={styles.lbl}>Advice</div>
            <div className={styles.note}>Walk 30 minutes a day. Repeat HbA1c in three months.</div>
          </div>
        </>
      )
    case 'followup':
      return (
        <>
          <Bar title="Follow-up" meta="Next visit booked" />
          <div className={styles.winBody}>
            <Row k="Thursday, 10:30 am · Dr. Shetty" v="Booked" />
            <div className={styles.wa}>
              Namaskara Lakshmi, this is Sunrise Family Clinic. Your follow-up is on Thursday at 10:30 am. Your prescription is in MyElth.
              <small>Sent from the clinic&apos;s WhatsApp ✓✓</small>
            </div>
          </div>
        </>
      )
  }
}
