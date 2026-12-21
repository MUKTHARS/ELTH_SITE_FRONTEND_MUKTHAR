import Link from 'next/link'
import type { ReactNode } from 'react'
import type { ModuleIcon } from '@/content/enterprise'
import {
  E_HERO, E_PROOF, E_PLATFORM, E_MODULES, E_WORKFLOW, E_SYSTEMS, E_ENTERPRISE, E_GOVERNANCE, E_CTA,
} from '@/content/enterprise'
import { HeroComposite } from './screens'
import Workflow from './Workflow'
import styles from './Enterprise.module.scss'

// Sections of the enterprise homepage, top to bottom.

type Cta = { label: string; href: string }

function Btn({ cta, variant, arrow }: { cta: Cta; variant: 'teal' | 'ghost'; arrow?: boolean }) {
  const cls = `${styles.btn} ${variant === 'teal' ? styles.btnTeal : styles.btnGhost}`
  const label = <>{cta.label}{arrow && <span aria-hidden="true">→</span>}</>
  return /^https?:\/\//.test(cta.href)
    ? <a href={cta.href} className={cls}>{label}</a>
    : <Link href={cta.href} className={cls}>{label}</Link>
}

function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className={styles.head}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.title}>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </div>
  )
}

function Section({ id, tint, children }: { id?: string; tint?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`${styles.section} ${tint ? styles.tint : ''}`}>
      <div className={styles.wrap}>{children}</div>
    </section>
  )
}

// ─── 1. Hero + proof bar ────────────────────────────────────────────────────
export function EnterpriseHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroWrap}>
        <div className={styles.heroTop}>
          <div>
            <span className={styles.heroBadge}><em>{E_HERO.badge}</em>{E_HERO.eyebrow}</span>
            <h1 className={styles.heroTitle}>
              {E_HERO.titleLead} <span>{E_HERO.titleAccent}</span>
            </h1>
            <p className={styles.heroLead}>{E_HERO.lead}</p>
            <div className={styles.heroActions}>
              <Btn cta={E_HERO.primary} variant="teal" arrow />
              <Btn cta={E_HERO.secondary} variant="ghost" />
            </div>
            <ul className={styles.heroChecks}>
              {E_HERO.checks.map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <HeroComposite />
        </div>

        <ul className={styles.proofbar} aria-label="At a glance">
          {E_PROOF.map(p => (
            <li key={p.value}><b>{p.value}</b><span>{p.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ─── 2. Platform: two products on one record ────────────────────────────────
export function Platform() {
  const { products, flow, layer } = E_PLATFORM
  return (
    <Section>
      <Head eyebrow={E_PLATFORM.eyebrow} title={E_PLATFORM.title} intro={E_PLATFORM.intro} />
      <div className={styles.arch}>
        {products.map(p => (
          <Link key={p.name} href={p.href} className={`${styles.prod} ${p.tone === 'my' ? styles.prodMy : ''}`}>
            <span className={styles.prodAudience}>{p.audience}</span>
            <h3 className={styles.prodName}>{p.name}</h3>
            <p className={styles.prodLine}>{p.line}</p>
            <ul className={styles.chips}>
              {p.chips.map(c => <li key={c}>{c}</li>)}
            </ul>
          </Link>
        ))}
        <div className={styles.flowline}>
          <span className={styles.down}>{flow.down}</span>
          <span className={styles.up}>{flow.up}</span>
        </div>
        <div className={styles.layer}>
          <div>
            <span className={styles.layerEyebrow}>{layer.eyebrow}</span>
            <h3>{layer.title}</h3>
          </div>
          <ul>
            {layer.items.map(i => <li key={i.title}><b>{i.title}</b>{i.body}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}

// ─── 3. Module grid ─────────────────────────────────────────────────────────
const ICONS: Record<ModuleIcon, ReactNode> = {
  mic:   <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></>,
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  file:  <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  pill:  <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7zM8.5 8.5l7 7" />,
  users: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-1a6 6 0 0 1 12 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a6 6 0 0 0-4-5.7" /></>,
  chat:  <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />,
  phone: <><rect x="5" y="2" width="14" height="20" rx="3" /><path d="M11 18h2" /></>,
  grid:  <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>,
}

export function Modules() {
  return (
    <Section tint>
      <Head eyebrow={E_MODULES.eyebrow} title={E_MODULES.title} intro={E_MODULES.intro} />
      <ul className={styles.modules}>
        {E_MODULES.items.map(m => {
          const my = m.product === 'MyElth'
          return (
            <li key={m.title} className={`${styles.mod} ${my ? styles.modMy : ''}`}>
              <div className={styles.ico}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">{ICONS[m.icon]}</svg>
              </div>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <span className={`${styles.tag} ${my ? styles.tagMy : styles.tagDoc}`}>{m.product}</span>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

// ─── 4. Workflow ────────────────────────────────────────────────────────────
export function WorkflowSection() {
  return (
    <Section>
      <Head eyebrow={E_WORKFLOW.eyebrow} title={E_WORKFLOW.title} />
      <Workflow steps={E_WORKFLOW.steps} />
    </Section>
  )
}

// ─── 5. Systems of medicine ─────────────────────────────────────────────────
export function Systems() {
  return (
    <section id="systems" className={`${styles.section} ${styles.tint}`}>
      <div className={`${styles.wrap} ${styles.sys}`}>
        <Head eyebrow={E_SYSTEMS.eyebrow} title={E_SYSTEMS.title} intro={E_SYSTEMS.body} />
        <ol className={styles.timeline}>
          {E_SYSTEMS.timeline.map(t => (
            <li key={t.date + t.title} className={styles.tl}>
              <span className={styles.tlDate}>{t.date}</span>
              <div>
                <b>
                  {t.title}
                  <span className={`${styles.pill} ${t.kind === 'Ayurveda' ? styles.pillAyur : styles.pillAllo}`}>{t.kind}</span>
                </b>
                <p>{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ─── 6. Hospitals and groups ────────────────────────────────────────────────
export function EnterpriseBand() {
  return (
    <section id="enterprise" className={`${styles.section} ${styles.ent}`}>
      <div className={styles.entWrap}>
        <div>
          <span className={styles.entEyebrow}>{E_ENTERPRISE.eyebrow}</span>
          <h2 className={`${styles.title} ${styles.entTitle}`}>{E_ENTERPRISE.title}</h2>
          <p className={styles.entBody}>{E_ENTERPRISE.body}</p>
          <Btn cta={E_ENTERPRISE.cta} variant="teal" arrow />
        </div>
        <dl className={styles.spec}>
          {E_ENTERPRISE.spec.map(s => (
            <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

// ─── 7. Trust and governance ────────────────────────────────────────────────
export function Governance() {
  return (
    <Section id="trust">
      <Head eyebrow={E_GOVERNANCE.eyebrow} title={E_GOVERNANCE.title} intro={E_GOVERNANCE.intro} />
      <ul className={styles.gov}>
        {E_GOVERNANCE.items.map(g => (
          <li key={g.key} className={styles.g}>
            <div className={styles.gKey}>{g.key}</div>
            <h3>{g.title}</h3>
            <p>{g.body}</p>
          </li>
        ))}
      </ul>
      <ul className={styles.status}>
        {E_GOVERNANCE.status.map(s => (
          <li key={s.label} className={s.live ? styles.live : styles.wip}>{s.label}</li>
        ))}
      </ul>
      <Link href={E_GOVERNANCE.link.href} className={styles.govLink}>{E_GOVERNANCE.link.label} →</Link>
    </Section>
  )
}

// ─── 8. Closing call to action ──────────────────────────────────────────────
export function EnterpriseCta() {
  return (
    <section className={styles.cta}>
      <div className={styles.wrap}>
        <div className={styles.ctaBox}>
          <div>
            <h2>{E_CTA.title}</h2>
            <p>{E_CTA.body}</p>
          </div>
          <div className={styles.ctaActions}>
            <Btn cta={E_CTA.primary} variant="teal" />
            <Btn cta={E_CTA.secondary} variant="ghost" />
          </div>
        </div>
      </div>
    </section>
  )
}
