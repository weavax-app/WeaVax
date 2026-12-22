'use client'

import { useMemo, useState } from 'react'
import {
  Apple,
  CalendarClock,
  Dumbbell,
  Flame,
  LayoutDashboard,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { AgendaPanel } from '@/components/companion/agenda-panel'
import { HabitsPanel } from '@/components/companion/habits-panel'
import { NutritionPanel } from '@/components/companion/nutrition-panel'
import { OneRmPanel } from '@/components/companion/one-rm-panel'
import { RoutinesPanel } from '@/components/companion/routines-panel'
import { TodayPanel } from '@/components/companion/today-panel'
import type { CompanionTab } from '@/components/companion/types'
import {
  initialHabits,
  initialRecords,
  type Habit,
  type PersonalRecord,
} from '@/lib/core-data'
import {
  computeMacros,
  estimateOneRm,
  formatKg,
  type NutritionGoal,
} from '@/lib/metrics'

const tabs: { id: CompanionTab; label: string; icon: LucideIcon }[] = [
  { id: 'hoy', label: 'Hoy', icon: LayoutDashboard },
  { id: 'habitos', label: 'Hábitos', icon: Flame },
  { id: 'rutinas', label: 'Rutinas', icon: Dumbbell },
  { id: '1rm', label: '1RM', icon: TrendingUp },
  { id: 'nutricion', label: 'Nutrición', icon: Apple },
  { id: 'agenda', label: 'Agenda', icon: CalendarClock },
]

const liftExercises = [
  ...initialRecords.map((record) => record.exercise),
  'Remo con barra',
]

export function CompanionApp() {
  const [activeTab, setActiveTab] = useState<CompanionTab>('hoy')
  const [habits, setHabits] = useState<Habit[]>(initialHabits)
  const [records, setRecords] = useState<PersonalRecord[]>(initialRecords)
  const [nutritionWeight, setNutritionWeight] = useState(72)
  const [nutritionGoal, setNutritionGoal] =
    useState<NutritionGoal>('mantenimiento')
  const [liftWeight, setLiftWeight] = useState(82.5)
  const [liftReps, setLiftReps] = useState(6)
  const [liftExercise, setLiftExercise] = useState(liftExercises[0])
  const [savedMessage, setSavedMessage] = useState<string | null>(null)

  const macros = useMemo(
    () => computeMacros(nutritionWeight, nutritionGoal),
    [nutritionWeight, nutritionGoal],
  )
  const completedHabits = habits.filter((habit) => habit.done).length

  function toggleHabit(id: string) {
    setHabits((previous) =>
      previous.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit,
      ),
    )
  }

  function updateLiftWeight(value: number) {
    setLiftWeight(value)
    setSavedMessage(null)
  }

  function updateLiftReps(value: number) {
    setLiftReps(value)
    setSavedMessage(null)
  }

  function updateLiftExercise(value: string) {
    setLiftExercise(value)
    setSavedMessage(null)
  }

  function saveLift() {
    const estimate = estimateOneRm(liftWeight, liftReps)
    if (estimate <= 0) return

    const existing = records.find((record) => record.exercise === liftExercise)
    if (existing && existing.oneRm >= estimate) {
      setSavedMessage(
        `${liftExercise}: tu marca registrada sigue siendo ${formatKg(existing.oneRm)}.`,
      )
      return
    }

    setRecords((previous) =>
      existing
        ? previous.map((record) =>
            record.exercise === liftExercise
              ? { ...record, oneRm: estimate, date: 'hoy' }
              : record,
          )
        : [...previous, { exercise: liftExercise, oneRm: estimate, date: 'hoy' }],
    )
    setSavedMessage(`Nuevo récord en ${liftExercise}: ${formatKg(estimate)}.`)
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const navigationKeys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!navigationKeys.includes(event.key)) return
    event.preventDefault()

    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = tabs.length - 1

    const nextTab = tabs[nextIndex]
    setActiveTab(nextTab.id)
    document.getElementById(`companion-tab-${nextTab.id}`)?.focus()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader variant="app" />

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pulse">
                Companion web
              </p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                Tu día en WeaVax Core
              </h1>
              <p className="mt-2 text-sm text-muted">
                Martes, 22 de diciembre ·{' '}
                <span className="font-semibold text-foreground">
                  {completedHabits} de {habits.length}
                </span>{' '}
                hábitos completados
              </p>
            </div>
            <p className="max-w-xs rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              Vista interactiva de demostración: los cambios viven mientras
              esta pestaña está abierta.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Secciones del companion"
            className="mt-8 flex gap-1.5 overflow-x-auto rounded-2xl border border-line bg-surface p-1.5"
          >
            {tabs.map((tab, index) => {
              const Icon = tab.icon
              const active = tab.id === activeTab

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`companion-tab-${tab.id}`}
                  aria-selected={active}
                  aria-controls={`companion-panel-${tab.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-extrabold transition-colors sm:text-sm ${
                    active
                      ? 'bg-brand text-white'
                      : 'text-muted hover:bg-background hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`companion-panel-${activeTab}`}
            aria-labelledby={`companion-tab-${activeTab}`}
            className="mt-6"
          >
            {activeTab === 'hoy' ? (
              <TodayPanel
                habits={habits}
                macros={macros}
                records={records}
                onNavigate={setActiveTab}
              />
            ) : null}

            {activeTab === 'habitos' ? (
              <HabitsPanel habits={habits} onToggle={toggleHabit} />
            ) : null}

            {activeTab === 'rutinas' ? <RoutinesPanel /> : null}

            {activeTab === '1rm' ? (
              <OneRmPanel
                weight={liftWeight}
                reps={liftReps}
                exercise={liftExercise}
                exercises={liftExercises}
                records={records}
                savedMessage={savedMessage}
                onWeightChange={updateLiftWeight}
                onRepsChange={updateLiftReps}
                onExerciseChange={updateLiftExercise}
                onSave={saveLift}
              />
            ) : null}

            {activeTab === 'nutricion' ? (
              <NutritionPanel
                weight={nutritionWeight}
                goal={nutritionGoal}
                macros={macros}
                onWeightChange={setNutritionWeight}
                onGoalChange={setNutritionGoal}
              />
            ) : null}

            {activeTab === 'agenda' ? <AgendaPanel /> : null}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
