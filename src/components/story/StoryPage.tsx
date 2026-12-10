'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import StoreButtons, { hasStoreListing } from '@components/site/StoreButtons'
import { ROUTES } from '@constants/routes'
import { S, STATIONS, initStore } from './store'
import { HERO, CHAPTERS, END, STORY_INTRO } from './content'
import type { Engine } from './three/engine'
import styles from './Story.module.scss'

// The MyElth story: a scroll-driven 3D page in the style of the portfolio.
// All text is ordinary HTML and readable without JavaScript, WebGL or motion;
// the 3D canvas sits behind it. With reduced motion, the opening room and the
// smooth scrolling are skipped and the scenes hold still.

type Mode = 'init' | 'room' | 'plain'

const hasWebGL = () => {
  try { const c = document.createElement('canvas'); return Boolean(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export default function StoryPage() {
  const [mode, setMode] = useState<Mode>('init')
  const [ready, setReady] = useState(false)
  const [flat, setFlat] = useState(false)
  const [inRoom, setInRoom] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const roomSec = useRef<HTMLElement>(null)
  const roomUi = useRef<HTMLDivElement>(null)
  const fade = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    initStore()
    const gl = hasWebGL()
    if (!gl) setFlat(true)
    setMode(gl && !S.reduced ? 'room' : 'plain')
  }, [])

  useEffect(() => {
    if (mode === 'init') return
    gsap.registerPlugin(ScrollTrigger)
    if (process.env.NODE_ENV !== 'production') Object.assign(window, { __storyS: S })
    let alive = true
    let engine: Engine | null = null
    const triggers: ScrollTrigger[] = []

    // smooth scrolling
    let raf: ((t: number) => void) | null = null
    if (!S.reduced) {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 })
      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)
      raf = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
    }

    // one trigger for the scroll inside each station, one for the move to the next
    const copyOf = (j: number) => document.querySelector<HTMLElement>(`#story-${STATIONS[j]} [data-copy]`)
    STATIONS.forEach((id, i) => {
      const el = document.getElementById(`story-${id}`)
      if (!el) return
      const hold = (s: ScrollTrigger) => { S.hold[i] = s.progress }
      triggers.push(ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: hold, onRefresh: hold }))
      if (i < STATIONS.length - 1) {
        let seen = false
        const trans = (s: ScrollTrigger) => {
          S.trans[i] = s.progress
          if (S.reduced) return
          const p = s.progress
          if (p > 0 || seen) {
            const a = copyOf(i), b = copyOf(i + 1)
            if (a) a.style.opacity = String(Math.max(0, 1 - p * 2.2))
            if (b) b.style.opacity = String(Math.max(0, Math.min(1, p * 2.2 - 1.2)))
          }
          seen = true
        }
        triggers.push(ScrollTrigger.create({ trigger: el, start: 'bottom bottom', end: 'bottom top', onUpdate: trans, onRefresh: trans }))
      }
    })

    // the opening room: its scroll progress drives the camera flight
    if (mode === 'room' && roomSec.current) {
      const upd = (s: ScrollTrigger) => {
        const p = (S.room = s.progress)
        setInRoom(p < 0.93)
        if (roomUi.current) {
          roomUi.current.style.setProperty('--hint', String(Math.min(1, Math.max(0, 1 - p * 6))))
          roomUi.current.style.visibility = p < 0.93 ? '' : 'hidden'
        }
        if (fade.current) {
          const up = gsap.utils.clamp(0, 1, (p - 0.8) / 0.13), down = gsap.utils.clamp(0, 1, (p - 0.93) / 0.07)
          fade.current.style.opacity = String(p < 0.93 ? up : 1 - down)
        }
      }
      triggers.push(ScrollTrigger.create({ trigger: roomSec.current, start: 'top top', end: 'bottom top', onUpdate: upd, onRefresh: upd }))
    } else {
      S.room = 1
    }

    // the 3D scene loads after the text is on screen
    const fail = () => { if (!alive) return; setFlat(true); setReady(true); if (mode === 'room') setMode('plain') }
    if (canvas.current && !flat) {
      import('./three/engine')
        .then((m) => m.start(canvas.current as HTMLCanvasElement, { room: mode === 'room' }))
        .then((e) => {
          if (!alive) { e.dispose(); return }
          engine = e
          setReady(true)
          if (S.reduced) S.intro = 1
          else gsap.to(S, { intro: 1, duration: 2.2, ease: 'power2.inOut' })
        })
        .catch((err) => { console.error(err); fail() })
    } else setReady(true)
    const safe = window.setTimeout(() => setReady(true), 9000)
    requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      alive = false
      window.clearTimeout(safe)
      triggers.forEach((t) => t.kill())
      gsap.killTweensOf(S)
      if (raf) { gsap.ticker.remove(raf); gsap.ticker.lagSmoothing(500, 33) }
      lenisRef.current?.destroy(); lenisRef.current = null
      engine?.dispose()
      S.room = 1
    }
    // flat is read once when the mode is settled
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  const go = (id: string) => (e: MouseEvent) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 2.2 })
    else el.scrollIntoView()
    el.focus({ preventScroll: true })
  }

  const showStores = hasStoreListing()

  return (
    <div className={cx(styles.story, ready && styles.ready, flat && styles.flat, inRoom && styles.inRoom, mode === 'room' && !ready && styles.booting)}>
      <div className={styles.gl} aria-hidden="true"><canvas ref={canvas} /></div>

      {mode === 'room' && (
        <>
          <section ref={roomSec} className={styles.roomSpacer} aria-hidden="true" />
          <div ref={roomUi} className={styles.roomUi}>
            <div className={styles.intro} aria-hidden="true">
              <p className={styles.big}>{STORY_INTRO.name}</p>
              <p>{STORY_INTRO.line}</p>
            </div>
            <a className={styles.enter} href="#story-top" onClick={go('story-top')}>{STORY_INTRO.enter}</a>
          </div>
          <div ref={fade} className={styles.fade} aria-hidden="true" />
        </>
      )}

      <section id="story-top" tabIndex={-1} className={styles.st} style={{ '--vh': 150 } as CSSProperties}>
        <div className={styles.pin}>
          <div className={cx(styles.copy, styles.hero)} data-copy>
            <p className={styles.kicker}>{HERO.eyebrow}</p>
            <h1>{HERO.title}</h1>
            <p className={styles.lead}>{HERO.sub}</p>
            <p className={styles.storyLine}>{HERO.story}</p>
            <div className={styles.row}>
              {showStores ? <div className={styles.stores}><StoreButtons /></div> : <Link className={styles.btn} href={ROUTES.CONTACT}>Ask us about MyElth</Link>}
            </div>
          </div>
        </div>
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.id} id={`story-${c.id}`} tabIndex={-1} className={styles.st} style={{ '--vh': c.vh } as CSSProperties}>
          <div className={styles.pin}>
            <div className={cx(styles.copy, i % 2 === 0 && styles.right)} data-copy>
              <p className={styles.kicker}>{c.kicker}</p>
              <h2>{c.title}</h2>
              <p className={styles.lead}>{c.body}</p>
              {c.story && <p className={styles.storyLine}>{c.story}</p>}
            </div>
          </div>
        </section>
      ))}

      <section id="story-end" tabIndex={-1} className={cx(styles.st, styles.end)}>
        <div className={styles.pin}>
          <div className={cx(styles.copy, styles.right)} data-copy>
            <p className={styles.kicker}>{END.kicker}</p>
            <h2>{END.title}</h2>
            <p className={styles.lead}>{END.body}</p>
            <div className={styles.row}>
              {showStores ? <div className={styles.stores}><StoreButtons /></div> : <Link className={styles.btn} href={ROUTES.CONTACT}>Ask us about MyElth</Link>}
            </div>
            <dl className={styles.faq}>
              {END.faq.map((f) => (
                <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>
              ))}
            </dl>
            <p className={styles.links}>
              <Link href={ROUTES.PATIENTS}>MyElth for patients</Link>
              <Link href={ROUTES.TRUST}>How we handle health data</Link>
            </p>
            <p className={styles.footnote}>{END.footnote}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
