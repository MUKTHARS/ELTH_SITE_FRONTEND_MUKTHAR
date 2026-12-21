import Image from 'next/image'
import Link from 'next/link'
import {
  H_IMG, H_HERO, H_MARQUEE, H_STATEMENT, H_PROOF, H_PRODUCTS, H_OFFER, H_STORIES, H_WHY, H_TRUST, H_CTA,
} from '@/content/halo'
import { HALO_BLUR } from '@/content/haloBlur'
import styles from './Halo.module.scss'

// Homepage in the Halo theme (night navy → electric blue → day grey).
// Server components only; the scroll and pointer motion lives in HaloMotion.

type Cta = { label: string; href: string }
type Tone = 'violet' | 'ghost' | 'white' | 'ink'

function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}

// Halo's pill: uppercase label with a round icon disc on the right.
export function Pill({ label, href, tone = 'violet', icon = '↗' }: Cta & { tone?: Tone; icon?: string }) {
  const cls = `${styles.pill} ${styles[`pill_${tone}`]}`
  const inner = <>{label}<span className={styles.disc} aria-hidden="true">{icon}</span></>
  return isExternal(href) ? <a href={href} className={cls}>{inner}</a> : <Link href={href} className={cls}>{inner}</Link>
}

// Words wrapped one by one so HaloMotion can bring them into focus on scroll.
function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((w, i) => <span key={i} className={styles.w} data-w>{w} </span>)}</>
}

// ─── 1. Hero ────────────────────────────────────────────────────────────────
export function HaloHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.heroArt} data-tilt aria-hidden="true">
        <Image src={H_IMG.hero} alt="" width={1600} height={1000} priority sizes="(max-width: 900px) 140vw, 1200px" className={styles.heroImg} />
      </div>
      <div className={styles.heroCopy}>
        <h1 className={styles.heroTitle}>
          <span className={styles.heroLine} data-rise>{H_HERO.line}</span>
          <span className={`${styles.heroLine} ${styles.serif}`} data-rise>{H_HERO.accent}</span>
        </h1>
        <div className={styles.heroActions} data-rise>
          <Pill {...H_HERO.primary} />
          <Pill {...H_HERO.secondary} tone="ghost" icon="→" />
        </div>
      </div>
      <ul className={styles.strip}>
        {H_HERO.strip.map(s => (
          <li key={s.title}>
            <Link href={s.href} className={styles.stripItem}>
              <Image src={s.img} alt="" width={56} height={56} className={styles.stripImg} />
              <span><b>{s.title}</b>{s.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ─── 2. Dusk: product preview, marquee, statement, proof ───────────────────
export function HaloDusk() {
  return (
    <section className={styles.dusk}>
      <div className={styles.wrap}>
        <figure className={styles.preview} data-grow>
          <Image src={H_IMG.chart} alt="ElthDoc patient chart: HbA1c trend, latest lab report with results outside the lab's range, and a timeline across Ayurveda and allopathy" width={1920} height={1200} sizes="(max-width: 1280px) 100vw, 1200px" placeholder="blur" blurDataURL={HALO_BLUR[H_IMG.chart]} />
        </figure>

        <div className={styles.marqueeHead}><span className={styles.serif}>{H_MARQUEE.label}</span></div>
        <div className={styles.marquee} aria-label="What Saple includes">
          <div className={styles.marqueeTrack}>
            {[...H_MARQUEE.items, ...H_MARQUEE.items].map((m, i) => (
              <span key={i} aria-hidden={i >= H_MARQUEE.items.length}>{m}</span>
            ))}
          </div>
        </div>

        <div className={styles.statement}>
          <div className={styles.seal}>
            <Image src={H_IMG.s} alt="" width={84} height={84} className={styles.sealImg} />
            <span>{H_STATEMENT.seal[0]}<br />{H_STATEMENT.seal[1]}</span>
          </div>
          <p className={styles.statementText} data-words>
            {H_STATEMENT.parts.map((p, i) =>
              'text' in p
                ? <Words key={i} text={p.text} />
                : (
                  <span key={i} className={`${styles.w} ${styles.inlineChip}`} data-w>
                    <Image src={p.chip.img} alt="" width={40} height={40} />
                    {p.chip.label}
                  </span>
                ),
            )}
          </p>
        </div>

        <ul className={styles.proof}>
          {H_PROOF.map(p => (
            <li key={p.label} className={styles.proofCard} data-rise>
              <span className={styles.proofLabel}>{p.label}</span>
              <span className={styles.proofNum} data-count={p.num}>{p.num}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ─── 3. Two products ────────────────────────────────────────────────────────
export function HaloProducts() {
  return (
    <section className={styles.day}>
      <div className={styles.wrap}>
        <div className={styles.orbStage} aria-hidden="true">
          <Image src={H_IMG.orb} alt="" width={1000} height={1000} sizes="520px" className={styles.orbImg} data-float />
        </div>
        <h2 className={styles.centerTitle} data-words><Words text={H_PRODUCTS.title[0]} /><br /><Words text={H_PRODUCTS.title[1]} /></h2>
        <div className={styles.split}>
          {H_PRODUCTS.columns.map(c => (
            <div key={c.name}>
              <div className={styles.splitHead}>
                <span className={styles.splitName}>{c.name}</span>
                <Link href={c.href} className={`${styles.arrowDisc} ${c.tone === 'ink' ? styles.arrowInk : ''}`} aria-label={`About ${c.name}`}>↗</Link>
              </div>
              <ul className={styles.splitRows}>
                {c.rows.map(r => <li key={r.label}><Link href={r.href}>{r.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 4. Offer card ──────────────────────────────────────────────────────────
export function HaloOffer() {
  return (
    <section className={styles.dayTight}>
      <div className={styles.wrap}>
        <div className={styles.offer}>
          <Image src={H_IMG.keys} alt="" width={1000} height={1000} sizes="420px" className={styles.offerImg} data-float aria-hidden="true" />
          <div className={styles.offerCopy}>
            <h2 className={styles.offerTitle}>{H_OFFER.title}</h2>
            <Pill {...H_OFFER.cta} tone="white" />
          </div>
          <ul className={styles.offerChecks}>
            {H_OFFER.checks.map(c => <li key={c}><span aria-hidden="true">✓</span>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

// ─── 5. Product stories ─────────────────────────────────────────────────────
export function HaloStories() {
  return (
    <section className={styles.day}>
      <div className={styles.wrap}>
        <span className={styles.eyebrow}>{H_STORIES.eyebrow}</span>
        <h2 className={styles.title} data-words><Words text={H_STORIES.title[0]} /><br /><Words text={H_STORIES.title[1]} /></h2>
        <p className={styles.intro}>{H_STORIES.intro}</p>
        <div className={styles.stories}>
          {H_STORIES.rows.map((r, i) => (
            <article key={r.title} className={`${styles.story} ${i % 2 ? styles.storyFlip : ''}`} data-rise>
              <div className={styles.storyCopy}>
                <div className={styles.tags}>{r.tags.map(t => <span key={t}>{t}</span>)}</div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <Pill {...r.cta} tone="violet" />
              </div>
              {r.kind === 'phones' ? (
                <div className={styles.phones}>
                  <Image src={r.img} alt={r.alt} width={780} height={1688} sizes="220px" placeholder="blur" blurDataURL={HALO_BLUR[r.img]} />
                  <Image src={r.img2!} alt="" width={780} height={1688} sizes="220px" placeholder="blur" blurDataURL={HALO_BLUR[r.img2!]} />
                </div>
              ) : (
                <figure className={styles.shot}>
                  <Image src={r.img} alt={r.alt} width={1920} height={1250} sizes="(max-width: 900px) 100vw, 640px" placeholder="blur" blurDataURL={HALO_BLUR[r.img]} />
                </figure>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 6. Why Saple ───────────────────────────────────────────────────────────
export function HaloWhy() {
  return (
    <section className={styles.night}>
      <div className={styles.wrap}>
        <span className={`${styles.eyebrow} ${styles.eyebrowDark} ${styles.center}`}>{H_WHY.eyebrow}</span>
        <h2 className={`${styles.centerTitle} ${styles.onDark}`} data-words><Words text={H_WHY.title[0]} /><br /><Words text={H_WHY.title[1]} /></h2>
        <ul className={styles.why}>
          {H_WHY.items.map(w => (
            <li key={w.title} data-rise>
              <Image src={w.img} alt="" width={64} height={64} className={styles.whyImg} />
              <b>{w.title}</b>
              <span>{w.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ─── 7. Trust ───────────────────────────────────────────────────────────────
export function HaloTrust() {
  return (
    <section className={styles.blue}>
      <div className={styles.wrap}>
        <div className={styles.trustCard} data-rise>
          <Image src={H_IMG.shield} alt="" width={1000} height={1000} sizes="260px" className={styles.trustImg} />
          <div>
            <span className={styles.eyebrow}>{H_TRUST.eyebrow}</span>
            <h2 className={styles.trustTitle}>{H_TRUST.title} <span className={styles.serif}>{H_TRUST.accent}</span></h2>
            <p className={styles.trustBody}>{H_TRUST.body}</p>
            <ul className={styles.status}>
              {H_TRUST.status.map(s => (
                <li key={s.label} className={s.live ? styles.live : styles.pending}><i aria-hidden="true" />{s.label}</li>
              ))}
            </ul>
            <Link href={H_TRUST.link.href} className={styles.textLink}>{H_TRUST.link.label} →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 8. Closing call ────────────────────────────────────────────────────────
export function HaloCta() {
  return (
    <section className={styles.closing}>
      <div className={styles.orbit} aria-hidden="true">
        <figure className={`${styles.orbitShot} ${styles.o1}`} data-drift="-1"><Image src={H_IMG.admin} alt="" width={1920} height={1200} sizes="360px" /></figure>
        <figure className={`${styles.orbitPhone} ${styles.o2}`} data-drift="0.6"><Image src={H_IMG.myelth} alt="" width={780} height={1688} sizes="150px" /></figure>
        <figure className={`${styles.orbitShot} ${styles.o3}`} data-drift="1"><Image src={H_IMG.chart} alt="" width={1920} height={1200} sizes="360px" /></figure>
        <figure className={`${styles.orbitPhone} ${styles.o4}`} data-drift="-0.6"><Image src={H_IMG.access} alt="" width={780} height={1688} sizes="150px" /></figure>
      </div>
      <div className={styles.closingCopy}>
        <h2 className={styles.closingTitle} data-words><Words text={H_CTA.title} /></h2>
        <p className={styles.closingBody}>{H_CTA.body}</p>
        <div className={styles.closingActions}>
          <Pill {...H_CTA.primary} icon="→" />
          <Pill {...H_CTA.secondary} tone="ink" />
        </div>
      </div>
    </section>
  )
}
