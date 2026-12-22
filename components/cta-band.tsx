import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CoreLogo } from '@/components/brand'
import { SITE } from '@/lib/site'

export function CtaBand() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-brand-gradient p-px">
          <div className="rounded-[31px] bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
            <CoreLogo className="mx-auto size-16" />
            <h2 className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Empieza por un día. El resto se sincroniza solo.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
              Abre el companion, marca tus hábitos, registra tu rutina y deja que
              WeaVax Core ordene la semana.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/panel"
                className="inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-brand/85"
              >
                Abrir el companion
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE.parentUrl}
                className="inline-flex items-center gap-2 rounded-2xl border border-line bg-background px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-brand/60"
              >
                Conocer WeaVax
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
