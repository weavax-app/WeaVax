'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Apple,
  CalendarClock,
  Check,
  ChevronRight,
  Dumbbell,
  Flame,
  ListChecks,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { coreModules, type ModuleId } from '@/lib/core-data'

const moduleIcons: Record<ModuleId, LucideIcon> = {
  productividad: ListChecks,
  habitos: Flame,
  rutinas: Dumbbell,
  '1rm': TrendingUp,
  nutricion: Apple,
  agenda: CalendarClock,
}

export function ModulesShowcase() {
  const [activeId, setActiveId] = useState<ModuleId>(coreModules[0].id)

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const navigationKeys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
    if (!navigationKeys.includes(event.key)) return
    event.preventDefault()

    let nextIndex = index
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % coreModules.length
    if (event.key === 'ArrowUp')
      nextIndex = (index - 1 + coreModules.length) % coreModules.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = coreModules.length - 1

    const nextModule = coreModules[nextIndex]
    setActiveId(nextModule.id)
    document.getElementById(`module-tab-${nextModule.id}`)?.focus()
  }

  return (
    <section id="modulos" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
            Seis módulos · Un solo sistema
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Todo lo que tu día necesita, conectado.
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted">
            Elige un módulo y mira cómo se conecta con el resto de tu semana.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Módulos de WeaVax Core"
            aria-orientation="vertical"
            className="flex flex-col gap-2 lg:col-span-5"
          >
            {coreModules.map((module, index) => {
              const Icon = moduleIcons[module.id]
              const active = module.id === activeId

              return (
                <button
                  key={module.id}
                  type="button"
                  role="tab"
                  id={`module-tab-${module.id}`}
                  aria-selected={active}
                  aria-controls={`module-panel-${module.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveId(module.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`group flex items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    active
                      ? 'border-brand/50 bg-surface'
                      : 'border-transparent hover:border-line hover:bg-surface/60'
                  }`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? 'bg-brand text-white'
                        : 'border border-line bg-surface text-muted group-hover:text-foreground'
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold text-foreground">
                      {module.name}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {module.tagline}
                    </span>
                  </span>
                  <ChevronRight
                    className={`size-4 shrink-0 transition-all ${
                      active
                        ? 'translate-x-0 text-brand opacity-100'
                        : '-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7">
            {coreModules.map((module) => {
              if (module.id !== activeId) return null
              const Icon = moduleIcons[module.id]

              return (
                <div
                  key={module.id}
                  role="tabpanel"
                  id={`module-panel-${module.id}`}
                  aria-labelledby={`module-tab-${module.id}`}
                  className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-foreground sm:text-2xl">
                        {module.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand">
                        {module.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                    {module.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {module.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                          <Check
                            className="size-3"
                            aria-hidden="true"
                            strokeWidth={3}
                          />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {module.sample.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-line bg-background px-3.5 py-3"
                      >
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-black text-foreground">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href="/panel"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-brand transition-colors hover:text-foreground"
                  >
                    Probar en el companion
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
