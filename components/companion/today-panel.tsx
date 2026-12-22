'use client'

import {
  Apple,
  CalendarClock,
  Check,
  Dumbbell,
  Flame,
  TrendingUp,
} from 'lucide-react'
import type { CompanionTab } from '@/components/companion/types'
import { categoryStyles } from '@/lib/category-styles'
import {
  agendaWeek,
  routines,
  type Habit,
  type PersonalRecord,
} from '@/lib/core-data'
import { formatKg, formatNumber, type MacroTargets } from '@/lib/metrics'

type TodayPanelProps = {
  habits: Habit[]
  macros: MacroTargets
  records: PersonalRecord[]
  onNavigate: (tab: CompanionTab) => void
}

export function TodayPanel({
  habits,
  macros,
  records,
  onNavigate,
}: TodayPanelProps) {
  const today = agendaWeek.find((day) => day.today) ?? agendaWeek[0]
  const routine = routines.find((item) => item.id === 'tiron') ?? routines[0]
  const completed = habits.filter((habit) => habit.done).length
  const nextBlocks = today.blocks.slice(2, 5)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <article className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
            <Flame className="size-4 text-brand" aria-hidden="true" />
            Hábitos de hoy
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('habitos')}
            className="text-xs font-extrabold text-brand transition-colors hover:text-foreground"
          >
            Ver hábitos
          </button>
        </div>

        <p className="mt-4 text-3xl font-black tracking-tight text-foreground">
          {completed}
          <span className="text-base font-bold text-muted">
            {' '}
            / {habits.length} completados
          </span>
        </p>

        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {habits.map((habit) => (
            <span
              key={habit.id}
              className={`h-2 flex-1 rounded-full ${
                habit.done ? 'bg-brand-gradient' : 'bg-background'
              }`}
            />
          ))}
        </div>

        <ul className="mt-4 space-y-2">
          {habits.slice(0, 4).map((habit) => (
            <li key={habit.id} className="flex items-center gap-2.5 text-xs">
              <span
                className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                  habit.done
                    ? 'border-brand bg-brand text-white'
                    : 'border-line text-transparent'
                }`}
                aria-hidden="true"
              >
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              <span
                className={
                  habit.done
                    ? 'text-muted line-through'
                    : 'font-bold text-foreground'
                }
              >
                {habit.name}
              </span>
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
            <Dumbbell className="size-4 text-brand" aria-hidden="true" />
            Entreno de hoy
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('rutinas')}
            className="text-xs font-extrabold text-brand transition-colors hover:text-foreground"
          >
            Ver rutina
          </button>
        </div>

        <p className="mt-4 text-xl font-black tracking-tight text-foreground">
          {routine.name}
        </p>
        <p className="mt-1 text-xs text-muted">
          {routine.duration} min · {routine.exercises.length} ejercicios ·{' '}
          {routine.focus}
        </p>

        <ul className="mt-4 space-y-2">
          {routine.exercises.slice(0, 3).map((exercise) => (
            <li
              key={exercise.exercise}
              className="flex items-center justify-between gap-3 rounded-xl border border-line bg-background px-3 py-2 text-xs"
            >
              <span className="min-w-0 truncate font-bold text-foreground">
                {exercise.exercise}
              </span>
              <span className="shrink-0 font-black text-muted">
                {exercise.sets} × {exercise.reps} · {exercise.loadLabel}
              </span>
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
            <CalendarClock className="size-4 text-pulse" aria-hidden="true" />
            Próximos bloques
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('agenda')}
            className="text-xs font-extrabold text-brand transition-colors hover:text-foreground"
          >
            Ver agenda
          </button>
        </div>

        <ul className="mt-4 divide-y divide-line/70">
          {nextBlocks.map((block) => (
            <li
              key={`${block.time}-${block.title}`}
              className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="w-10 shrink-0 text-xs font-black text-muted">
                {block.time}
              </span>
              <span
                className={`mt-1.5 size-2 shrink-0 rounded-full ${
                  categoryStyles[block.category].dot
                }`}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block text-xs font-extrabold text-foreground">
                  {block.title}
                </span>
                <span className="block truncate text-[11px] text-muted">
                  {block.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
            <Apple className="size-4 text-pulse" aria-hidden="true" />
            Objetivo de hoy
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('nutricion')}
            className="text-xs font-extrabold text-brand transition-colors hover:text-foreground"
          >
            Ajustar nutrición
          </button>
        </div>

        <p className="mt-4 text-3xl font-black tracking-tight text-brand-gradient">
          {formatNumber(macros.calories)}{' '}
          <span className="text-base font-bold text-foreground">kcal</span>
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-line bg-background px-3 py-2.5">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Proteína
            </dt>
            <dd className="mt-0.5 text-sm font-black text-foreground">
              {macros.protein} g
            </dd>
          </div>
          <div className="rounded-xl border border-line bg-background px-3 py-2.5">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Carbos
            </dt>
            <dd className="mt-0.5 text-sm font-black text-foreground">
              {macros.carbs} g
            </dd>
          </div>
          <div className="rounded-xl border border-line bg-background px-3 py-2.5">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Grasa
            </dt>
            <dd className="mt-0.5 text-sm font-black text-foreground">
              {macros.fat} g
            </dd>
          </div>
        </dl>
      </article>

      <article className="rounded-3xl border border-line bg-surface p-5 sm:col-span-2 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
            <TrendingUp className="size-4 text-pulse" aria-hidden="true" />
            Marcas guardadas
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('1rm')}
            className="text-xs font-extrabold text-brand transition-colors hover:text-foreground"
          >
            Abrir 1RM
          </button>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {records.map((record) => (
            <div
              key={record.exercise}
              className="rounded-2xl border border-line bg-background px-4 py-3"
            >
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                {record.exercise}
              </dt>
              <dd className="mt-1 text-lg font-black text-brand-gradient">
                {formatKg(record.oneRm)}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  )
}
