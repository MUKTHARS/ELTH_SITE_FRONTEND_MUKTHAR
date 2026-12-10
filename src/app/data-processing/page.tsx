import { Metadata } from 'next'
import { DataProcessingSection } from '@sections/legal'

export const metadata: Metadata = {
  title: 'Data processing',
  description: 'How Saple AI processes clinic and patient data: tenant isolation, security measures and where data is stored.',
}

export default function DataProcessingPage() {
  return <DataProcessingSection />
}
