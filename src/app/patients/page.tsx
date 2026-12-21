import type { Metadata } from 'next'
import { PageHero, Block, CardGrid, Faq, SmallPrint, PrimaryButton, TextLink } from '@components/site/blocks'
import ProductScreen from '@components/site/ProductScreen'
import StoreButtons, { hasStoreListing } from '@components/site/StoreButtons'
import { FACTS } from '@config/facts'
import { ROUTES } from '@constants/routes'
import { PATIENTS_HERO, PATIENTS_SECTIONS, PATIENTS_FAQ, PATIENTS_FOOTNOTE } from '@/content/pages'

export const metadata: Metadata = {
  title: 'MyElth — patient records app for your family',
  description: 'MyElth keeps your prescriptions, reports and visit notes from your clinic, and the reports you already have, for everyone in your family. Free for patients of clinics that use Saple.',
}

// Written for a family member who arrived from a clinic's message.
// "Open MyElth" and the store buttons appear only once their links are set in
// src/config/facts.ts; if neither is set, the page points to the contact form.
export default function PatientsPage() {
  const hasWeb = Boolean(FACTS.myElthWebUrl)
  const hasStores = hasStoreListing()

  return (
    <>
      <PageHero
        eyebrow={PATIENTS_HERO.eyebrow}
        title={PATIENTS_HERO.title}
        sub={PATIENTS_HERO.sub}
        actions={
          <>
            {hasWeb && <PrimaryButton label="Open MyElth" href={FACTS.myElthWebUrl!} />}
            {hasStores && <StoreButtons />}
            {!hasWeb && !hasStores && <TextLink label="Ask us about MyElth" href={ROUTES.CONTACT} />}
            {/* <TextLink label="See the MyElth story" href={ROUTES.MYELTH_STORY} /> */}
          </>
        }
        visual={<ProductScreen screen="myelthHome" />}
      />

      <Block title="What MyElth does for you.">
        <CardGrid items={PATIENTS_SECTIONS} />
      </Block>

      <Block title="Questions" tone="tint" narrow>
        <Faq items={PATIENTS_FAQ} />
      </Block>

      <SmallPrint>{PATIENTS_FOOTNOTE}</SmallPrint>
    </>
  )
}
