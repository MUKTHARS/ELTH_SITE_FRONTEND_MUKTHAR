'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { TERMS_SECTIONS } from '@constants/terms'
import styles from './TermsSection.module.scss'

export default function TermsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <Image src="/images/top.jpg" alt="" fill priority sizes="100vw" className={styles.bgImage} />
        <div className={styles.scrim} />
      </div>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.heading}>Terms of Service</h1>
          <p className={styles.sub}>
            These Terms govern Your access to and use of the Saple AI website, the MyElth mobile application, and related services, owned and operated by Monobot Agentic Automations LLP.
          </p>
        </div>

        <div className={styles.list}>
          {TERMS_SECTIONS.map((sec) => (
            <motion.div
              key={sec.title}
              className={styles.card}
            >
              <h2 className={styles.cardTitle}>{sec.title}</h2>
              <p className={styles.cardBody}>{sec.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
