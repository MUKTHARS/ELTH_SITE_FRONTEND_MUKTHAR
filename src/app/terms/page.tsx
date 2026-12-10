import { Metadata } from 'next'
import { TermsSection } from '@sections/legal'

export const metadata: Metadata = {
  title: 'Terms of service',
  description: 'The terms governing use of the Saple AI website, the MyElth app and our services.',
}

export default function TermsPage() {
  return <TermsSection />
}
