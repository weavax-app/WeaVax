import type { Metadata } from 'next'
import { CompanionApp } from '@/components/companion/companion-app'

export const metadata: Metadata = {
  title: 'Companion',
  description:
    'Companion web de WeaVax Core: hábitos, rutinas, calculadora de 1RM, nutrición y agenda sincronizada en una sola vista.',
  alternates: {
    canonical: 'https://core.weavax.link/panel',
  },
}

export default function PanelPage() {
  return <CompanionApp />
}
