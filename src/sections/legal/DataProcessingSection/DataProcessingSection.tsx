'use client'

import { motion } from 'framer-motion'
import { DATA_PROCESSING_SECTIONS } from '@constants/dataProcessing'
import styles from './DataProcessingSection.module.scss'

export default function DataProcessingSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Legal · Security</span>
          <h1 className={styles.heading}>Data Processing</h1>
          <p className={styles.sub}>
            How Saple AI processes hospital and patient data, and the technical and organisational measures in place to protect it — for hospital compliance and IT teams evaluating the platform.
          </p>
        </div>

        <div className={styles.list}>
          {DATA_PROCESSING_SECTIONS.map((sec) => (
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
