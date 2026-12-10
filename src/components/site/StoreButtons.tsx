import Image from 'next/image'
import { FACTS } from '@config/facts'
import styles from './Site.module.scss'

// Store buttons appear only for listings set in src/config/facts.ts.
export function hasStoreListing() {
  return Boolean(FACTS.appStoreUrl || FACTS.playStoreUrl)
}

export default function StoreButtons() {
  return (
    <>
      {FACTS.playStoreUrl && (
        <a href={FACTS.playStoreUrl} target="_blank" rel="noopener noreferrer" className={styles.store}>
          <Image src="/images/logos/playstore.png" alt="" width={22} height={22} />
          Get MyElth on Google Play
        </a>
      )}
      {FACTS.appStoreUrl && (
        <a href={FACTS.appStoreUrl} target="_blank" rel="noopener noreferrer" className={styles.store}>
          <Image src="/images/logos/apple.png" alt="" width={19} height={22} />
          Download MyElth on the App Store
        </a>
      )}
    </>
  )
}
