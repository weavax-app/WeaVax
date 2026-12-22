import { AgendaSection } from '@/components/agenda-section'
import { CtaBand } from '@/components/cta-band'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/hero'
import { ModulesShowcase } from '@/components/modules-showcase'
import { NutritionSection } from '@/components/nutrition-section'
import { OneRmSection } from '@/components/one-rm-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ModulesShowcase />
        <OneRmSection />
        <AgendaSection />
        <NutritionSection />
        <Faq />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
