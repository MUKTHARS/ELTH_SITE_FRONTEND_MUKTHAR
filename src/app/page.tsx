import {
  PageHero, ProofStrip, Block, CardGrid, Steps, Split, BodyText, Points, TextLink, CtaBand,
  PrimaryButton, SecondaryButton, Heading,
} from '@components/site/blocks'
import ProductScreen from '@components/site/ProductScreen'
import { TRIAL_HREF } from '@config/facts'
import { ROUTES } from '@constants/routes'
import {
  HOME_HERO, PROOF, PROBLEM, ONE_VISIT, SYSTEMS, FAMILIES, PRIVACY_BRIEF, HOME_CTA,
} from '@/content/home'

// Home: the eight sections of the brief, top to bottom.
export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        eyebrow={HOME_HERO.eyebrow}
        title={HOME_HERO.title}
        sub={HOME_HERO.sub}
        note={HOME_HERO.note}
        actions={
          <>
            <PrimaryButton label="Book a demo" href={ROUTES.CONTACT} />
            <SecondaryButton label="Start a 14-day free trial" href={TRIAL_HREF} />
          </>
        }
        visual={<ProductScreen screen="chart" />}
      />

      {/* 2. Proof strip */}
      <ProofStrip items={PROOF} />

      {/* 3. The problem */}
      <Block title={PROBLEM.title}>
        <CardGrid items={PROBLEM.cards} />
      </Block>

      {/* 4. How it works — one visit */}
      <Block title={ONE_VISIT.title} tone="tint">
        <Steps steps={ONE_VISIT.steps} />
      </Block>

      {/* 5. Every system of medicine */}
      <Block>
        <Split screen="ayurveda">
          <Heading>{SYSTEMS.title}</Heading>
          <BodyText>{SYSTEMS.body}</BodyText>
          <Points items={SYSTEMS.points} />
        </Split>
      </Block>

      {/* 6. For patients and families */}
      <Block tone="tint">
        <Split screen="myelthHome">
          <Heading>{FAMILIES.title}</Heading>
          <BodyText>{FAMILIES.body}</BodyText>
          <TextLink label={FAMILIES.link} href={ROUTES.PATIENTS} />
        </Split>
      </Block>

      {/* 7. Privacy, briefly */}
      <Block title={PRIVACY_BRIEF.title} narrow>
        <Points items={PRIVACY_BRIEF.points} />
        <TextLink label={PRIVACY_BRIEF.link} href={ROUTES.TRUST} />
      </Block>

      {/* 8. Closing call to action */}
      <CtaBand
        title={HOME_CTA.title}
        body={HOME_CTA.body}
        primary={{ label: 'Start free trial', href: TRIAL_HREF }}
        secondary={{ label: 'Book a demo', href: ROUTES.CONTACT }}
      />
    </>
  )
}

