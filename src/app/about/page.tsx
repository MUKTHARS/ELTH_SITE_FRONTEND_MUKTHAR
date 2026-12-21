import type { Metadata } from 'next'
import { PageHero, Block, BodyText, CardGrid, PrimaryButton, siteStyles } from '@components/site/blocks'
import { FACTS } from '@config/facts'
import { siteConfig } from '@config/site'
import { ROUTES } from '@constants/routes'
import { ABOUT_HERO, ABOUT_BODY } from '@/content/pages'

export const metadata: Metadata = {
  title: 'About us — built in Bengaluru, with the clinics that use it',
  description: 'Saple AI is made in Bengaluru by Monobot Agentic Automations LLP, alongside the clinics that use it: one patient record and tools that make the doctor\'s day lighter.',
}

// Team and clinic lists stay hidden until they have entries in
// src/config/facts.ts (clinics only with their written permission).
export default function AboutPage() {
  const details = [
    siteConfig.company,
    FACTS.llpin && `LLPIN ${FACTS.llpin}`,
    siteConfig.city,
  ].filter(Boolean).join(' · ')

  return (
    <>
      <PageHero
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        actions={<PrimaryButton label="Contact us" href={ROUTES.CONTACT} />}
      />

      <Block narrow>
        <BodyText>{ABOUT_BODY}</BodyText>
      </Block>

      {FACTS.team.length > 0 && (
        <Block title="The team" tone="tint">
          <CardGrid items={FACTS.team.map(t => ({ title: `${t.name} — ${t.role}`, body: t.line }))} />
        </Block>
      )}

      {FACTS.clinicsUsingSaple.length > 0 && (
        <Block title="Clinics using Saple">
          <CardGrid columns={4} items={FACTS.clinicsUsingSaple.map(c => ({ title: c.name, body: '' }))} />
        </Block>
      )}

      <Block title="Company details" tone="tint" narrow>
        <p className={siteStyles.bodyText}>
          {details}
          {siteConfig.email && <><br /><a href={`mailto:${siteConfig.email}`} className={siteStyles.textLink}>{siteConfig.email}</a></>}
        </p>
      </Block>
    </>
  )
}
