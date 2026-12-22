import { ChevronDown } from 'lucide-react'
import { faqItems } from '@/lib/core-data'

export function Faq() {
  return (
    <section id="faq" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
            Preguntas frecuentes
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Lo que conviene saber antes de empezar.
          </h2>
        </div>

        <div className="mt-8 divide-y divide-line rounded-3xl border border-line bg-surface px-5 sm:px-6">
          {faqItems.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-extrabold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
