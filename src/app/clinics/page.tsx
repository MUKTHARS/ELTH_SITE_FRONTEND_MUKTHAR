import type { Metadata } from 'next'
import { PageHero, Block, ScreenRows, CtaBand, PrimaryButton, SecondaryButton } from '@components/site/blocks'
import ProductScreen from '@components/site/ProductScreen'
import { FACTS, TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'
import { CLINICS_HERO, CLINICS_ROWS, CLINICS_CTA } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Clinic software for doctors — ElthDoc',
  description: 'ElthDoc runs a small clinic from check-in to follow-up: patient lookup by mobile number, one chart per patient, dictated notes the doctor signs, prescriptions, reports and WhatsApp reminders. Ayurveda and allopathy.',
}

export default function ClinicsPage() {
  return (
    <>
      <PageHero
        eyebrow={CLINICS_HERO.eyebrow}
        title={CLINICS_HERO.title}
        sub={CLINICS_HERO.sub}
        actions={
          <>
            <PrimaryButton label="Start free trial" href={TRIAL_HREF} />
            <SecondaryButton label="Book a demo" href={ROUTES.CONTACT} />
          </>
        }
        visual={<ProductScreen screen="lookup" />}
      />

      <Block title="The doctor's day, screen by screen.">
        <ScreenRows rows={CLINICS_ROWS} />
      </Block>

      <CtaBand
        title={CLINICS_CTA.title}
        body={CLINICS_CTA.body}
        primary={{ label: 'Start free trial', href: TRIAL_HREF }}
        quote={FACTS.clinicQuote}
      />
    </>
  )
}
