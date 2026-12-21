'use client'

import { useEffect } from 'react'

// Scroll and pointer motion for the Halo homepage. Mounted on the homepage
// only, so other pages keep their own scrolling. Everything is tied to scroll
// position; nothing runs on a timer. With reduced motion it does nothing and
// the page reads as plain, fully visible content.
//
//   data-rise   fades and rises into place (hero on load, the rest on scroll)
//   data-words  child [data-w] words go from blurred and faint to sharp, scrubbed
//   data-grow   scales up from 0.9 as it enters
//   data-drift  vertical parallax, factor in the attribute
//   data-float  slow vertical float
//   data-count  number counts up once, keeping any suffix ("14 days")
//   data-tilt   follows the pointer a few degrees
//
// GSAP and Lenis are loaded after the page is on screen, so they are not part
// of the first download. The hero's entrance is CSS (Halo.module.scss).

export default function HaloMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cleanup: (() => void) | undefined
    let cancelled = false

    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)

      const html = document.documentElement
      const prevBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'

      const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      const ctx = gsap.context(() => {
        const ease = 'power3.out'

        // hero rises in with CSS; leave it out here
        const heroRise = gsap.utils.toArray<HTMLElement>('section:first-of-type [data-rise]')

        // everything else rises as it enters
        gsap.utils.toArray<HTMLElement>('[data-rise]').filter(el => !heroRise.includes(el)).forEach(el => {
          gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        })

        // words come into focus, scrubbed by scroll
        gsap.utils.toArray<HTMLElement>('[data-words]').forEach(block => {
          const words = block.querySelectorAll('[data-w]')
          if (!words.length) return
          gsap.fromTo(words, { opacity: 0.14, filter: 'blur(6px)' }, {
            opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.08,
            scrollTrigger: { trigger: block, start: 'top 85%', end: 'bottom 45%', scrub: true },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-grow]').forEach(el => {
          gsap.fromTo(el, { scale: 0.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } })
        })

        gsap.utils.toArray<HTMLElement>('[data-drift]').forEach(el => {
          const f = parseFloat(el.dataset.drift || '1')
          gsap.fromTo(el, { yPercent: 30 * f }, { yPercent: -30 * f, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
          gsap.to(el, { y: -16, duration: 3.2 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
        })

        gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => {
          const m = /^(\d+)(.*)$/.exec(el.dataset.count || '')
          if (!m) return
          const target = parseInt(m[1], 10)
          const suffix = m[2]
          const o = { v: 0 }
          gsap.to(o, {
            v: target, duration: 1.4, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => { el.textContent = Math.round(o.v) + suffix },
          })
        })
      })

      // hero art follows the pointer
      const tilt = document.querySelector<HTMLElement>('[data-tilt]')
      const onMove = (e: PointerEvent) => {
        if (!tilt) return
        const x = e.clientX / window.innerWidth - 0.5
        const y = e.clientY / window.innerHeight - 0.5
        gsap.to(tilt, { x: x * 30, y: y * 20, rotate: x * 4, duration: 1.2, ease: 'power3.out' })
      }
      window.addEventListener('pointermove', onMove)

      cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        ctx.revert()
        gsap.ticker.remove(raf)
        lenis.destroy()
        html.style.scrollBehavior = prevBehavior
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return null
}
