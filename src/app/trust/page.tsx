import type { Metadata } from 'next'
import { PageHero, Block, Prose, LinkRow } from '@components/site/blocks'
import { ROUTES } from '@constants/routes'
import { TRUST_HERO, TRUST_SECTIONS } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Privacy and trust — how we look after health data',
  description: 'How Saple handles patient health data: records from other clinics stay hidden until the patient grants access, every access is logged, and the doctor approves every AI draft.',
}

// Every sentence on this page must be true on the day it goes live. Lines
// that depend on an unconfirmed fact read it from src/config/facts.ts.
export default function TrustPage() {
  return (
    <>
      <PageHero eyebrow={TRUST_HERO.eyebrow} title={TRUST_HERO.title} sub={TRUST_HERO.sub} />

      <Block narrow>
        <Prose items={TRUST_SECTIONS} />
        <LinkRow
          links={[
            { label: 'Privacy policy', href: ROUTES.PRIVACY },
            { label: 'Terms', href: ROUTES.TERMS },
            { label: 'Data processing agreement', href: ROUTES.DATA_PROCESSING },
          ]}
        />
      </Block>
    </>
  )
}
