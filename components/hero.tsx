import Link from 'next/link'
import { ArrowRight, RefreshCw, ShieldCheck, Smartphone } from 'lucide-react'
import { CoreLogo, PulseLine } from '@/components/brand'
import { TodayPreview } from '@/components/today-preview'

const trustPoints = [
  { icon: ShieldCheck, label: 'Sin anuncios', tone: 'text-brand' },
  { icon: Smartphone, label: 'Móvil, web y escritorio', tone: 'text-pulse' },
  { icon: RefreshCw, label: 'Agenda siempre sincronizada', tone: 'text-muted' },
]

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-16 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-muted">
              <CoreLogo className="size-5" priority />
              Portal oficial · core.weavax.link
            </p>

            <h1 className="text-balance text-4xl font-black leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
              Entrena, come y ejecuta{' '}
              <span className="text-brand-gradient">al mismo pulso.</span>
            </h1>

            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              WeaVax Core reúne tus rutinas, tus marcas de 1RM, tu nutrición, tus
              hábitos y tu agenda sincronizada en un solo companion. Menos apps
              sueltas, más días bien cerrados.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/panel"
                className="inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-brand/85"
              >
                Abrir el companion
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href="#modulos"
                className="inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-brand/60"
              >
                Explorar módulos
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs font-semibold text-muted">
              {trustPoints.map((point) => (
                <li key={point.label} className="inline-flex items-center gap-2">
                  <point.icon
                    className={`size-4 ${point.tone}`}
                    aria-hidden="true"
                  />
                  {point.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <TodayPreview />
          </div>
        </div>

        <PulseLine
          id="hero-pulse-line"
          animate
          className="mt-14 h-10 sm:mt-16"
        />
      </div>
    </section>
  )
}
