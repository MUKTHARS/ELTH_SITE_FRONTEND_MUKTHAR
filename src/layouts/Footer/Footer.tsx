import Link                from 'next/link'
import { FOOTER_GROUPS }  from '@constants/navigation'
import { siteConfig }     from '@config/site'
import styles             from './Footer.module.scss'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>{siteConfig.name}</span>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <p className={styles.tagline}>ElthDoc · MyElth — by Saple AI</p>
          <p className={styles.built}>
            {siteConfig.company} · {siteConfig.city}
            {siteConfig.email && <><br /><a href={`mailto:${siteConfig.email}`} className={styles.link}>{siteConfig.email}</a></>}
          </p>
        </div>

        <div className={styles.groups}>
          {FOOTER_GROUPS.map(group => (
            <div key={group.title} className={styles.group}>
              <h4 className={styles.groupTitle}>{group.title}</h4>
              <ul className={styles.groupLinks}>
                {group.links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className={styles.groupLink}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© {new Date().getFullYear()} {siteConfig.company}. All rights reserved.</p>
      </div>
    </footer>
  )
}
