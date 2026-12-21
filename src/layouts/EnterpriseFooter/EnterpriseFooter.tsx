import Link from 'next/link'
import LogoMark from '@components/common/LogoMark/LogoMark'
import { siteConfig } from '@config/site'
import { E_FOOTER } from '@/content/enterprise'
import styles from './EnterpriseFooter.module.scss'

// Five-column enterprise footer, closing with the brand line.

export default function EnterpriseFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}><LogoMark />{siteConfig.name}</Link>
            <p>{E_FOOTER.blurb}</p>
            <span>
              {siteConfig.company} · {siteConfig.city}
              {siteConfig.email && <><br /><a href={`mailto:${siteConfig.email}`} className={styles.mail}>{siteConfig.email}</a></>}
            </span>
          </div>
          {E_FOOTER.groups.map(g => (
            <div key={g.title}>
              <h4 className={styles.groupTitle}>{g.title}</h4>
              <ul className={styles.links}>
                {g.links.map(l => (
                  <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {siteConfig.company}. All rights reserved.</span>
          <span className={styles.closing}>{E_FOOTER.closing}</span>
        </div>
      </div>
    </footer>
  )
}
