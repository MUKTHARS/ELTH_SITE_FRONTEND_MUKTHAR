import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Block, Faq, CtaBand, siteStyles } from '@components/site/blocks'
import PricingTable from '@components/site/PricingTable'
import { TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'
import { PRICING_HERO, ANNUAL_LINE, PRICING_FAQ } from '@/content/pricing'

export const metadata: Metadata = {
  title: 'Clinic software pricing',
  description: 'Saple pricing: Solo ₹2,500 a month, Clinic ₹4,500 a month, Group from ₹8,000 a month, plus GST. Every plan includes the full product. 14 days free, no card needed.',
}

export default function PricingPage() {
  return (
    <>
      <PageHero title={PRICING_HERO.title} sub={PRICING_HERO.sub} />

      <Block>
        <PricingTable />
        <p className={siteStyles.bodyText}>
          {ANNUAL_LINE} Running a hospital or several sites? See{' '}
          <Link href={ROUTES.GROUPS} className={siteStyles.textLink}>Hospitals and groups</Link>.
        </p>
      </Block>

      <Block title="Questions" tone="tint" narrow>
        <Faq
          items={[
            ...PRICING_FAQ,
            {
              q: 'Do you work with hospitals?',
              a: (
                <>
                  Yes — see <Link href={ROUTES.GROUPS} className={siteStyles.textLink}>Hospitals and groups</Link>, or{' '}
                  <Link href={ROUTES.CONTACT} className={siteStyles.textLink}>talk to us</Link>.
                </>
              ),
            },
          ]}
        />
      </Block>

      <CtaBand
        title="Try it in your clinic this week."
        body="Fourteen days free, set up in a day, with our team on the phone while you start."
        primary={{ label: 'Start free trial', href: TRIAL_HREF }}
        secondary={{ label: 'Book a demo', href: ROUTES.CONTACT }}
      />
    </>
  )
}
