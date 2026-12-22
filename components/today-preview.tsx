import { Dumbbell } from 'lucide-react'
import { categoryStyles } from '@/lib/category-styles'
import { agendaWeek, categoryLabels } from '@/lib/core-data'

export function TodayPreview() {
  const today = agendaWeek.find((day) => day.today) ?? agendaWeek[1]
  const upcoming = today.blocks.slice(2, 5)

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="h-0.5 w-full bg-brand-gradient" aria-hidden="true" />
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted">
              Hoy · Martes 22 dic
            </p>
            <h2 className="mt-1 text-lg font-black text-foreground">
              Resumen del día
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-2.5 py-1 text-[11px] font-bold text-muted">
            <span
              className="size-1.5 rounded-full bg-pulse pulse-soft"
              aria-hidden="true"
            />
            Sincronizado
          </span>
        </div>

        <div className="rounded-2xl border border-line bg-background p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <Dumbbell className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-foreground">
                  Tirón · Volumen
                </p>
                <p className="text-xs text-muted">
                  Dominadas 4×8 · Remo con barra 4×10
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-lg bg-brand/15 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand">
              Entreno
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-line bg-surface px-3 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                1RM banca
              </dt>
              <dd className="mt-0.5 text-sm font-black text-brand-gradient">
                102,5 kg
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-surface px-3 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Hábitos
              </dt>
              <dd className="mt-0.5 text-sm font-black text-foreground">3 / 5</dd>
            </div>
            <div className="rounded-xl border border-line bg-surface px-3 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Próximo
              </dt>
              <dd className="mt-0.5 text-sm font-black text-foreground">09:00</dd>
            </div>
          </dl>
        </div>

        <ul className="divide-y divide-line/70">
          {upcoming.map((block) => (
            <li key={`${block.time}-${block.title}`} className="flex items-center gap-3 py-2.5">
              <span className="w-11 shrink-0 text-xs font-bold text-muted">
                {block.time}
              </span>
              <span
                className={`size-2 shrink-0 rounded-full ${categoryStyles[block.category].dot}`}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold text-foreground">
                  {block.title}
                </span>
                <span className="block truncate text-[11px] text-muted">
                  {categoryLabels[block.category]} · {block.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
