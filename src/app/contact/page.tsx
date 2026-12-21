import type { Metadata } from 'next'
import { PageHero, Block } from '@components/site/blocks'
import ContactForm from '@components/site/ContactForm'
import { FACTS } from '@config/facts'
import { CONTACT_HERO } from '@/content/pages'
import styles from '@components/site/Contact.module.scss'

export const metadata: Metadata = {
  title: 'Book a demo — clinic software for your practice',
  description: 'Book a demo of Saple clinic software or ask us a question. For solo doctors, clinics, hospital groups and patients. We reply within one working day.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={CONTACT_HERO.eyebrow} title={CONTACT_HERO.title} sub={CONTACT_HERO.sub} />

      <Block>
        <div className={styles.layout}>
          <div className={styles.aside}>
            {FACTS.email && <a href={`mailto:${FACTS.email}`}>{FACTS.email}</a>}
            {FACTS.whatsappNumber && <span>WhatsApp {FACTS.whatsappNumber}</span>}
            {/* <span>Bengaluru</span> */}
          </div>
          <ContactForm />
        </div>
      </Block>
    </>
  )
}
