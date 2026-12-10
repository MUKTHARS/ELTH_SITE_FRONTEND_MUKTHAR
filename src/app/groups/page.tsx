import type { Metadata } from 'next'
import { PageHero, Block, CardGrid, CtaBand, PrimaryButton } from '@components/site/blocks'
import ProductScreen from '@components/site/ProductScreen'
import { ROUTES } from '@constants/routes'
import { GROUPS_HERO, GROUPS_POINTS, GROUPS_CTA } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Software for hospitals and clinic groups',
  description: 'Saple for hospitals and clinic groups: one patient record across doctors and sites, a front desk and queue for each site, and an admin view across all of them. From ₹8,000 a month.',
}

// Linked from Pricing and the footer, not the main navigation.
export default function GroupsPage() {
  return (
    <>
      <PageHero
        eyebrow={GROUPS_HERO.eyebrow}
        title={GROUPS_HERO.title}
        sub={GROUPS_HERO.sub}
        actions={<PrimaryButton label="Talk to us" href={ROUTES.CONTACT} />}
        visual={<ProductScreen screen="groupsAdmin" />}
      />

      <Block title="What a group gets.">
        <CardGrid items={GROUPS_POINTS} />
      </Block>

      <CtaBand
        title={GROUPS_CTA.title}
        body={GROUPS_CTA.body}
        primary={{ label: 'Talk to us', href: ROUTES.CONTACT }}
        secondary={{ label: 'See pricing', href: ROUTES.PRICING }}
      />
    </>
  )
}
