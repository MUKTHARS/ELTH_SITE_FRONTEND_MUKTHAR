'use client'

import { useEffect, useState } from 'react'
import type { WorkflowScreen } from '@/content/enterprise'
import { WorkflowPanel } from './screens'
import styles from './Enterprise.module.scss'

// Tabbed "one visit" workflow. Advances every 6 seconds; clicking a tab
// jumps to it and restarts the timer. Auto-advance is off for visitors who
// prefer reduced motion.

type Step = { title: string; body: string; screen: WorkflowScreen }

const INTERVAL = 6000

export default function Workflow({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setActive(a => (a + 1) % steps.length), INTERVAL)
    return () => clearTimeout(t)
  }, [active, steps.length])

  return (
    <div className={styles.wf}>
      <div className={styles.tabs} role="tablist" aria-label="Steps of a visit">
        {steps.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`wf-tab-${i}`}
            aria-selected={i === active}
            aria-controls="wf-panel"
            className={`${styles.tab} ${i === active ? styles.tabOn : ''}`}
            onClick={() => setActive(i)}
          >
            <span className={styles.tabNum}>{String(i + 1).padStart(2, '0')}</span>
            <span><b>{s.title}</b><small>{s.body}</small></span>
            {i === active && <span className={styles.tabBar} aria-hidden="true"><i key={active} /></span>}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div key={active} id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${active}`} className={styles.panel}>
          <WorkflowPanel screen={steps[active].screen} />
        </div>
      </div>
    </div>
  )
}
