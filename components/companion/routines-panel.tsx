'use client'

import { useState } from 'react'
import { Clock, Dumbbell } from 'lucide-react'
import { routines } from '@/lib/core-data'
import { formatNumber } from '@/lib/metrics'

export function RoutinesPanel() {
  const [selectedId, setSelectedId] = useState(routines[0].id)
  const routine = routines.find((item) => item.id === selectedId) ?? routines[0]
  const volume = routine.exercises.reduce(
    (total, exercise) => total + exercise.sets * exercise.reps * exercise.loadKg,
    0,
  )

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-4">
        <h2 className="text-lg font-black text-foreground">Tus rutinas</h2>
        <div className="flex flex-col gap-2">
          {routines.map((item) => {
            const active = item.id === routine.id

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                  active
                    ? 'border-brand/60 bg-surface'
                    : 'border-line bg-surface/60 hover:border-brand/40'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-foreground">
                    {item.name}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-muted">
                    <Clock className="size-3" aria-hidden="true" />
                    {item.duration} min
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {item.focus}
                </span>
              </button>
            )
          })}
        </div>
        <p className="rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          La rutina de hoy aparece también en tu agenda y en el resumen del día.
        </p>
      </div>

      <div className="lg:col-span-8">
        <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <Dumbbell className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-black text-foreground">
                  {routine.name}
                </h2>
                <p className="text-xs text-muted">
                  {routine.focus} · {routine.duration} min
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Volumen estimado
              </p>
              <p className="text-lg font-black text-brand-gradient">
                {volume > 0 ? `${formatNumber(volume)} kg` : 'Corporal'}
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
                  <th scope="col" className="pb-2 font-bold">
                    Ejercicio
                  </th>
                  <th scope="col" className="pb-2 text-center font-bold">
                    Series × reps
                  </th>
                  <th scope="col" className="pb-2 text-right font-bold">
                    Carga
                  </th>
                  <th
                    scope="col"
                    className="hidden pb-2 text-right font-bold sm:table-cell"
                  >
                    RIR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {routine.exercises.map((exercise) => (
                  <tr key={exercise.exercise}>
                    <th
                      scope="row"
                      className="py-3 pr-3 font-bold text-foreground"
                    >
                      {exercise.exercise}
                    </th>
                    <td className="py-3 text-center font-bold whitespace-nowrap text-muted">
                      {exercise.sets} × {exercise.reps}
                    </td>
                    <td className="py-3 text-right font-black whitespace-nowrap text-foreground">
                      {exercise.loadLabel}
                    </td>
                    <td className="hidden py-3 text-right font-bold text-muted sm:table-cell">
                      {exercise.rir === 0 ? '—' : exercise.rir}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {volume === 0 ? (
            <p className="mt-3 text-xs text-muted">
              Los ejercicios con peso corporal no suman volumen externo.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
