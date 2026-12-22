'use client'

import { useState } from 'react'
import { Monitor, RefreshCw, Smartphone } from 'lucide-react'
import { categoryStyles } from '@/lib/category-styles'
import { agendaWeek, categoryLabels } from '@/lib/core-data'

const dayNames: Record<string, string> = {
  lun: 'Lunes',
  mar: 'Martes',
  mie: 'Miércoles',
  jue: 'Jueves',
  vie: 'Viernes',
  sab: 'Sábado',
  dom: 'Domingo',
}

export function AgendaSchedule() {
  const today = agendaWeek.find((day) => day.today) ?? agendaWeek[0]
  const [selectedId, setSelectedId] = useState(today.id)
  const day = agendaWeek.find((item) => item.id === selectedId) ?? today

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const navigationKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!navigationKeys.includes(event.key)) return
    event.preventDefault()

    let nextIndex = index
    if (event.key === 'ArrowRight')
      nextIndex = (index + 1) % agendaWeek.length
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + agendaWeek.length) % agendaWeek.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = agendaWeek.length - 1

    const nextDay = agendaWeek[nextIndex]
    setSelectedId(nextDay.id)
    document.getElementById(`agenda-tab-${nextDay.id}`)?.focus()
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div>
          <h3 className="text-sm font-extrabold text-foreground">
            Semana del 21 al 27 de diciembre
          </h3>
          <p className="mt-0.5 text-xs text-muted">
            Rutinas, comidas, foco y hábitos en un solo calendario.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pulse/30 bg-pulse/10 px-2.5 py-1 text-[11px] font-bold text-pulse">
            <RefreshCw className="size-3" aria-hidden="true" />
            Sincronizada
          </span>
          <span
            className="hidden items-center gap-1.5 text-muted sm:inline-flex"
            aria-hidden="true"
          >
            <Smartphone className="size-4" />
            <Monitor className="size-4" />
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Días de la semana"
        className="grid grid-cols-7 gap-1.5 px-4 py-4 sm:gap-2 sm:px-6"
      >
        {agendaWeek.map((item, index) => {
          const active = item.id === day.id

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`agenda-tab-${item.id}`}
              aria-selected={active}
              aria-controls="agenda-day-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`flex flex-col items-center gap-0.5 rounded-2xl border px-1 py-2.5 transition-colors ${
                active
                  ? 'border-brand/60 bg-brand/15 text-foreground'
                  : 'border-line bg-background text-muted hover:border-brand/40 hover:text-foreground'
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-wide">
                {item.short}
              </span>
              <span className="text-sm font-black">{item.date}</span>
              <span
                className={`size-1.5 rounded-full ${
                  item.today ? 'bg-pulse' : 'bg-transparent'
                }`}
                aria-hidden="true"
              />
            </button>
          )
        })}
      </div>

      <div
        id="agenda-day-panel"
        role="tabpanel"
        aria-labelledby={`agenda-tab-${day.id}`}
        className="border-t border-line px-5 py-4 sm:px-6 sm:py-5"
      >
        <p className="text-[11px] font-bold uppercase tracking-widest text-muted">
          {day.today ? 'Hoy · ' : ''}
          {dayNames[day.id]} {day.date} de diciembre
        </p>

        <ul className="mt-2 divide-y divide-line/70">
          {day.blocks.map((block) => (
            <li
              key={`${block.time}-${block.title}`}
              className="grid grid-cols-[2.75rem_1fr] gap-3 py-3"
            >
              <span className="pt-0.5 text-xs font-black text-muted">
                {block.time}
              </span>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-extrabold text-foreground">
                    {block.title}
                  </p>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                      categoryStyles[block.category].chip
                    }`}
                  >
                    {categoryLabels[block.category]}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {block.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
