'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { PRIVACY_SECTIONS } from '@constants/privacy'
import styles from './PrivacySection.module.scss'

export default function PrivacySection() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <Image src="/images/top.jpg" alt="" fill priority sizes="100vw" className={styles.bgImage} />
        <div className={styles.scrim} />
      </div>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.heading}>Privacy Policy</h1>
          <p className={styles.sub}>
            This Privacy Policy applies to the MyElth mobile application and the Saple AI website, both owned and operated by Monobot Agentic Automations LLP.
          </p>
        </div>

        <div className={styles.list}>
          {PRIVACY_SECTIONS.map((sec) => (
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
