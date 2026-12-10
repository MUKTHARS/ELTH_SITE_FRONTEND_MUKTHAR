import { Metadata } from 'next'
import { PrivacySection } from '@sections/legal'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Saple AI and the MyElth app collect, use and protect your personal data.',
}

export default function PrivacyPage() {
  return <PrivacySection />
}
