'use client'

import { useState } from 'react'
import Link from 'next/link'
import LogoMark from '@components/common/LogoMark/LogoMark'
import { usePathname } from 'next/navigation'
import { ROUTES } from '@constants/routes'
import { useScrollProgress } from '@hooks/useScrollProgress'
import { IconMenu } from '@icons/index'
import { ENTERPRISE_MENU, HEADER_CTAS, UTILITY_BAR } from '@/content/enterprise'
import MobileMenu from '../MobileMenu/MobileMenu'
import styles from './EnterpriseNavbar.module.scss'

// Dark enterprise header: a utility bar that folds away on scroll, then the
// main bar with mega menus for Products and Solutions. The mobile drawer is
// the existing MobileMenu.

export default function EnterpriseNavbar() {
  const { scrolled } = useScrollProgress()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  // The full-screen MyElth story is laid out for a shorter header, so it
  // gets the main bar only.
  const pathname = usePathname()
  const compact = pathname === ROUTES.MYELTH_STORY
  // Halo theme: transparent over the homepage's night hero until you scroll.
  const top = pathname === ROUTES.HOME && !scrolled && !open

  return (
    <>
      <header className={`${styles.header} ${scrolled || compact ? styles.scrolled : ''} ${top ? styles.top : ''}`}>
        <div className={styles.util}>
          <div className={styles.utilInner}>
            <span>
              <b>{UTILITY_BAR.lead}</b> {UTILITY_BAR.text}{' '}
              <Link href={UTILITY_BAR.link.href}>{UTILITY_BAR.link.label} →</Link>
            </span>
            <span className={styles.utilRight}>
              {UTILITY_BAR.app && <Link href={UTILITY_BAR.app.href}>{UTILITY_BAR.app.label}</Link>}
              {UTILITY_BAR.email && <a href={`mailto:${UTILITY_BAR.email}`}>{UTILITY_BAR.email}</a>}
            </span>
          </div>
        </div>

        <div className={styles.bar}>
          <div className={styles.inner}>
            <Link href="/" className={styles.logo}>
              <LogoMark />Saple AI
            </Link>

            <nav className={styles.nav} aria-label="Main">
              {ENTERPRISE_MENU.map(item => (
                <div
                  key={item.label}
                  className={styles.item}
                  onMouseEnter={() => item.mega && setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  {item.mega ? (
                    <button
                      type="button"
                      className={styles.link}
                      aria-expanded={menu === item.label}
                      onClick={() => setMenu(menu === item.label ? null : item.label)}
                    >
                      {item.label} <span className={styles.chev} aria-hidden="true">▾</span>
                    </button>
                  ) : (
                    <Link href={item.href} className={styles.link}>{item.label}</Link>
                  )}

                  {item.mega && menu === item.label && (
                    <div className={`${styles.mega} ${item.mega.length > 2 ? styles.megaWide : ''}`}>
                      {item.mega.map(m => (
                        <Link key={m.title} href={m.href} className={styles.megaLink} onClick={() => setMenu(null)}>
                          {m.tag && <span className={`${styles.tag} ${m.tag.tone === 'my' ? styles.tagMy : styles.tagDoc}`}>{m.tag.label}</span>}
                          <b>{m.title}</b>
                          <span>{m.body}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className={styles.actions}>
              <Link href={HEADER_CTAS.secondary.href} className={`${styles.btn} ${styles.btnGhost}`}>{HEADER_CTAS.secondary.label}</Link>
              <Link href={HEADER_CTAS.primary.href} className={`${styles.btn} ${styles.btnTeal}`}>{HEADER_CTAS.primary.label}</Link>
              <button className={styles.menuBtn} onClick={() => setOpen(true)} aria-label="Open menu">
                <IconMenu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
