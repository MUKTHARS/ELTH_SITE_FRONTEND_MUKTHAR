import type { Metadata } from 'next'
import StoryPage from '@components/story/StoryPage'

export const metadata: Metadata = {
  title: 'The MyElth story — one family, one record',
  description:
    'Follow one family through MyElth, the patient records app: prescriptions and notes after each visit, old reports in one timeline, results shown against the lab\'s range, records for the whole family, and access only when you allow it.',
  alternates: { canonical: '/myelth' },
}

export default function MyElthStoryPage() {
  return <StoryPage />
}
