'use client'

import { Check, Flame, Info } from 'lucide-react'
import type { Habit } from '@/lib/core-data'

type HabitsPanelProps = {
  habits: Habit[]
  onToggle: (id: string) => void
}

export function HabitsPanel({ habits, onToggle }: HabitsPanelProps) {
  const completed = habits.filter((habit) => habit.done).length
  const progress = Math.round((completed / habits.length) * 100)
  const bestStreak = Math.max(...habits.map((habit) => habit.streak))

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div>
          <h2 className="text-lg font-black text-foreground">Hábitos de hoy</h2>
          <p className="mt-1 text-sm text-muted">
            Marca lo que ya hiciste. Lo que falta puede esperar al siguiente
            bloque.
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-3xl font-black tracking-tight text-foreground">
            {progress}
            <span className="text-base font-bold text-muted">%</span>
          </p>
          <p className="text-xs font-semibold text-muted">
            {completed} de {habits.length} completados
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <ul className="space-y-2.5">
          {habits.map((habit) => (
            <li key={habit.id}>
              <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-line bg-background p-4 transition-colors hover:border-brand/40">
                <input
                  type="checkbox"
                  checked={habit.done}
                  onChange={() => onToggle(habit.id)}
                  className="peer sr-only"
                />
                <span
                  className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-transparent transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
                  aria-hidden="true"
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-sm font-extrabold ${
                      habit.done ? 'text-muted line-through' : 'text-foreground'
                    }`}
                  >
                    {habit.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {habit.detail}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-muted">
                  <Flame className="size-3.5 text-brand" aria-hidden="true" />
                  {habit.streak} d
                </span>
              </label>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-line bg-background px-4 py-3 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-pulse" aria-hidden="true" />
          <p>
            Tu mejor racha activa es de{' '}
            <span className="font-bold text-foreground">{bestStreak} días</span>.
            Los escudos de descanso protegen la racha en los días libres
            programados.
          </p>
        </div>
      </div>
    </div>
  )
}
