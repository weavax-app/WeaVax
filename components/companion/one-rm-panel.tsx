'use client'

import { TrendingUp } from 'lucide-react'
import { OneRmCalculator } from '@/components/tools/one-rm-calculator'
import type { PersonalRecord } from '@/lib/core-data'
import { formatKg } from '@/lib/metrics'

type OneRmPanelProps = {
  weight: number
  reps: number
  exercise: string
  exercises: string[]
  records: PersonalRecord[]
  savedMessage: string | null
  onWeightChange: (value: number) => void
  onRepsChange: (value: number) => void
  onExerciseChange: (value: string) => void
  onSave: () => void
}

export function OneRmPanel({
  weight,
  reps,
  exercise,
  exercises,
  records,
  savedMessage,
  onWeightChange,
  onRepsChange,
  onExerciseChange,
  onSave,
}: OneRmPanelProps) {
  const sortedRecords = [...records].sort((a, b) => b.oneRm - a.oneRm)
  const bestRecord = Math.max(1, ...records.map((record) => record.oneRm))

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <OneRmCalculator
          weight={weight}
          reps={reps}
          exercise={exercise}
          exercises={exercises}
          savedMessage={savedMessage}
          onWeightChange={onWeightChange}
          onRepsChange={onRepsChange}
          onExerciseChange={onExerciseChange}
          onSave={onSave}
        />
      </div>

      <aside className="rounded-3xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-foreground">
            Tablero de marcas
          </h2>
          <TrendingUp className="size-4 text-pulse" aria-hidden="true" />
        </div>
        <p className="mt-1 text-xs text-muted">
          Guarda una estimación y el tablero conserva tu mejor marca por
          ejercicio.
        </p>

        <ul className="mt-5 space-y-4">
          {sortedRecords.map((record) => (
            <li key={record.exercise}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-bold text-foreground">
                  {record.exercise}
                </span>
                <span className="text-sm font-black text-foreground">
                  {formatKg(record.oneRm)}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-brand-gradient"
                  style={{
                    width: `${Math.round((record.oneRm / bestRecord) * 100)}%`,
                  }}
                />
              </div>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                Actualizado: {record.date}
              </p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
