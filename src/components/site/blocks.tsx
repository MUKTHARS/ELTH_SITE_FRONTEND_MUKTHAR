import Link from 'next/link'
import type { ReactNode } from 'react'
import { Button } from '@components/ui/button'
import { IconArrowRight, IconCheck } from '@icons/index'
import type { ScreenKey } from '@config/facts'
import ProductScreen from './ProductScreen'
import styles from './Site.module.scss'

// ─── Buttons ────────────────────────────────────────────────────────────────
type Cta = { label: string; href: string }

function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}

export function PrimaryButton({ label, href }: Cta) {
  return (
    <Button asChild size="lg" className={`bg-black hover:bg-black/90 ${styles.btn}`}>
      {isExternal(href) ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
    </Button>
  )
}

export function SecondaryButton({ label, href, onTeal = false }: Cta & { onTeal?: boolean }) {
  return (
    <Button asChild size="lg" variant="outline" className={`${styles.btn} ${onTeal ? styles.ctaOutline : ''}`}>
      {isExternal(href) ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
    </Button>
  )
}

export function TextLink({ label, href }: Cta) {
  return (
    <Link href={href} className={styles.textLink}>
      {label} <IconArrowRight size={16} strokeWidth={1.75} />
    </Link>
  )
}

// ─── Page hero ──────────────────────────────────────────────────────────────
interface PageHeroProps {
  eyebrow?: string
  title: string
  sub?: string
  actions?: ReactNode
  note?: string[]
  visual?: ReactNode
}

export function PageHero({ eyebrow, title, sub, actions, note, visual }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={visual ? styles.heroInner : styles.heroInnerSolo}>
        <div className={styles.heroCopy}>
          {eyebrow && <span className={styles.chip}><i aria-hidden="true" />{eyebrow}</span>}
          <h1 className={styles.heroTitle}>{title}</h1>
          {sub && <p className={styles.heroSub}>{sub}</p>}
          {actions && <div className={styles.actions}>{actions}</div>}
          {note && note.length > 0 && (
            <ul className={styles.note}>
              {note.map(n => (
                <li key={n} className={styles.noteItem}>
                  <IconCheck size={14} strokeWidth={2} /> {n}
                </li>
              ))}
            </ul>
          )}
        </div>
        {visual && <div className={styles.heroVisual}><div className={styles.stage}>{visual}</div></div>}
      </div>
    </section>
  )
}

// ─── Section block ──────────────────────────────────────────────────────────
interface BlockProps {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  tone?: 'white' | 'tint'
  narrow?: boolean
  children?: ReactNode
}

export function Block({ id, eyebrow, title, intro, tone = 'white', narrow, children }: BlockProps) {
  return (
    <section id={id} className={`${styles.block} ${tone === 'tint' ? styles.blockTint : ''}`}>
      <div className={`${styles.blockInner} ${narrow ? styles.blockNarrow : ''}`}>
        {(eyebrow || title || intro) && (
          <div className={styles.blockHeader}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            {title && <h2 className={styles.blockTitle}>{title}</h2>}
            {intro && <p className={styles.blockIntro}>{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

// ─── Cards ──────────────────────────────────────────────────────────────────
export type Item = { title: string; body: string }

export function CardGrid({ items, columns = 3 }: { items: Item[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={styles.cards} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {items.map((item, i) => (
        <li key={item.title} className={styles.card}>
          <span className={styles.cardIndex} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className={styles.cardTitle}>{item.title}</h3>
          <p className={styles.cardBody}>{item.body}</p>
        </li>
      ))}
    </ul>
  )
}

// ─── Proof strip ────────────────────────────────────────────────────────────
export function ProofStrip({ items }: { items: { strong: string; rest: string }[] }) {
  return (
    <section className={styles.proof} aria-label="At a glance">
      <ul className={styles.proofList}>
        {items.map(i => (
          <li key={i.strong} className={styles.proofItem}>
            <i className={styles.dot} aria-hidden="true" />
            <span><strong>{i.strong}</strong> {i.rest}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ─── Points list (bold lead + sentence) ─────────────────────────────────────
export function Points({ items }: { items: Item[] }) {
  return (
    <ul className={styles.points}>
      {items.map(p => (
        <li key={p.title} className={styles.point}>
          <IconCheck size={16} strokeWidth={2} />
          <span><strong>{p.title}</strong> {p.body}</span>
        </li>
      ))}
    </ul>
  )
}

// ─── Screen rows ────────────────────────────────────────────────────────────
export type ScreenRowItem = { label: string; title: string; body: string; screen: ScreenKey }

export function ScreenRows({ rows }: { rows: ScreenRowItem[] }) {
  return (
    <div className={styles.rows}>
      {rows.map((r, i) => (
        <div key={r.title} className={`${styles.row} ${i % 2 ? styles.rowFlip : ''}`}>
          <div className={styles.rowCopy}>
            <span className={styles.chip}><i aria-hidden="true" />{r.label}</span>
            <h3 className={styles.rowTitle}>{r.title}</h3>
            <p className={styles.rowBody}>{r.body}</p>
          </div>
          <div className={styles.rowScreen}>
            <div className={styles.stage}><ProductScreen screen={r.screen} /></div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Numbered steps with a small screen each ────────────────────────────────
export function Steps({ steps }: { steps: (Item & { screen: ScreenKey })[] }) {
  return (
    <ol className={styles.steps}>
      {steps.map((s, i) => (
        <li key={s.title} className={styles.step}>
          <span className={styles.stepNum}>Step {i + 1}</span>
          <h3 className={styles.stepTitle}>{s.title}</h3>
          <p className={styles.stepBody}>{s.body}</p>
          <div className={styles.stepScreen}>
            <ProductScreen screen={s.screen} size="small" />
          </div>
        </li>
      ))}
    </ol>
  )
}

// ─── Copy beside a screen ───────────────────────────────────────────────────
export function Split({ children, screen }: { children: ReactNode; screen: ScreenKey }) {
  return (
    <div className={styles.split}>
      <div className={styles.splitCopy}>{children}</div>
      <div className={styles.rowScreen}>
        <div className={styles.stage}><ProductScreen screen={screen} /></div>
      </div>
    </div>
  )
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className={styles.blockTitle}>{children}</h2>
}

export function BodyText({ children }: { children: ReactNode }) {
  return <p className={styles.bodyText}>{children}</p>
}

// ─── FAQ ────────────────────────────────────────────────────────────────────
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <dl className={styles.faq}>
      {items.map(i => (
        <div key={i.q} className={styles.faqItem}>
          <dt className={styles.faqQ}>{i.q}</dt>
          <dd className={styles.faqA}>{i.a}</dd>
        </div>
      ))}
    </dl>
  )
}

// ─── Closing call to action ─────────────────────────────────────────────────
interface CtaBandProps {
  title: string
  body?: string
  primary: Cta
  secondary?: Cta
  quote?: { quote: string; name: string; clinic: string } | null
}

export function CtaBand({ title, body, primary, secondary, quote }: CtaBandProps) {
  return (
    <section className={styles.cta}>
      <div className={styles.ctaInner}>
        <div className={styles.ctaCopy}>
          <h2 className={styles.ctaTitle}>{title}</h2>
          {body && <p className={styles.ctaBody}>{body}</p>}
          {quote && (
            <blockquote className={styles.quote}>
              “{quote.quote}”
              <footer>{quote.name}, {quote.clinic}</footer>
            </blockquote>
          )}
        </div>
        <div className={styles.ctaSide}>
          <span className={styles.rings} aria-hidden="true" />
          <div className={styles.actions}>
            <PrimaryButton {...primary} />
            {secondary && <SecondaryButton {...secondary} onTeal />}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Small print line ───────────────────────────────────────────────────────
export function SmallPrint({ children }: { children: ReactNode }) {
  return <p className={styles.smallPrint}>{children}</p>
}

// ─── Plain prose list ───────────────────────────────────────────────────────
export function Prose({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className={styles.prose}>
      {items.map(i => (
        <div key={i.title} className={styles.proseItem}>
          <h2>{i.title}</h2>
          <p>{i.body}</p>
        </div>
      ))}
    </div>
  )
}

export function LinkRow({ links }: { links: Cta[] }) {
  return (
    <div className={styles.linkRow}>
      {links.map(l => <TextLink key={l.href} {...l} />)}
    </div>
  )
}

export { styles as siteStyles }
