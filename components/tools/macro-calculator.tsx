'use client'

import { Minus, Plus } from 'lucide-react'
import {
  computeMacros,
  formatNumber,
  nutritionGoalLabels,
  nutritionGoals,
  type NutritionGoal,
} from '@/lib/metrics'

const MIN_WEIGHT = 40
const MAX_WEIGHT = 140

type MacroCalculatorProps = {
  weight: number
  goal: NutritionGoal
  onWeightChange: (value: number) => void
  onGoalChange: (goal: NutritionGoal) => void
}

function clampWeight(value: number) {
  return Math.min(MAX_WEIGHT, Math.max(MIN_WEIGHT, Math.round(value)))
}

export function MacroCalculator({
  weight,
  goal,
  onWeightChange,
  onGoalChange,
}: MacroCalculatorProps) {
  const macros = computeMacros(weight, goal)

  const macroRows = [
    {
      key: 'protein',
      label: 'Proteína',
      grams: macros.protein,
      kcal: macros.protein * 4,
      bar: 'bg-brand',
    },
    {
      key: 'carbs',
      label: 'Carbohidratos',
      grams: macros.carbs,
      kcal: macros.carbs * 4,
      bar: 'bg-pulse',
    },
    {
      key: 'fat',
      label: 'Grasa',
      grams: macros.fat,
      kcal: macros.fat * 9,
      bar: 'bg-foreground/50',
    },
  ]

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-black text-foreground">Objetivos diarios</h3>
        <span className="rounded-full border border-line bg-background px-2.5 py-1 text-[11px] font-bold text-muted">
          Estimación orientativa
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Peso corporal
            </p>
            <p className="text-sm font-black text-foreground">
              {weight} <span className="text-xs font-bold text-muted">kg</span>
            </p>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onWeightChange(clampWeight(weight - 1))}
              aria-label="Restar 1 kg"
              className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-background text-foreground transition-colors hover:border-brand/60"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <input
              type="range"
              min={MIN_WEIGHT}
              max={MAX_WEIGHT}
              step={1}
              value={weight}
              onChange={(event) => onWeightChange(Number(event.target.value))}
              aria-label="Peso corporal en kilogramos"
              className="w-full"
            />
            <button
              type="button"
              onClick={() => onWeightChange(clampWeight(weight + 1))}
              aria-label="Sumar 1 kg"
              className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-background text-foreground transition-colors hover:border-brand/60"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Objetivo
          </p>
          <div
            role="group"
            aria-label="Objetivo nutricional"
            className="mt-2 grid grid-cols-3 gap-1.5"
          >
            {nutritionGoals.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === goal}
                onClick={() => onGoalChange(option)}
                className={`h-11 rounded-xl border px-2 text-xs font-extrabold transition-colors ${
                  option === goal
                    ? 'border-brand bg-brand text-white'
                    : 'border-line bg-background text-muted hover:border-brand/50 hover:text-foreground'
                }`}
              >
                {nutritionGoalLabels[option]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-background p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
          Calorías objetivo
        </p>
        <p
          aria-live="polite"
          className="mt-1 text-5xl font-black leading-none tracking-tight text-brand-gradient"
        >
          {formatNumber(macros.calories)}
          <span className="ml-1.5 text-xl font-bold text-foreground">
            kcal
          </span>
        </p>

        <ul className="mt-5 space-y-4">
          {macroRows.map((row) => {
            const share = Math.min(100, Math.round((row.kcal / macros.calories) * 100))

            return (
              <li key={row.key}>
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="font-extrabold text-foreground">
                    {row.label}
                  </span>
                  <span className="font-black text-foreground">
                    {row.grams} g{' '}
                    <span className="font-semibold text-muted">
                      · {share}% de las kcal
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full ${row.bar}`}
                    style={{ width: `${share}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Cálculo base según tu peso y objetivo. Ajústalo con tu progreso real y
        tu entrenamiento.
      </p>
    </div>
  )
}
