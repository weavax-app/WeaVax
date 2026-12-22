'use client'

import { Apple } from 'lucide-react'
import { MacroCalculator } from '@/components/tools/macro-calculator'
import { mealPlan } from '@/lib/core-data'
import {
  formatNumber,
  type MacroTargets,
  type NutritionGoal,
} from '@/lib/metrics'

type NutritionPanelProps = {
  weight: number
  goal: NutritionGoal
  macros: MacroTargets
  onWeightChange: (value: number) => void
  onGoalChange: (goal: NutritionGoal) => void
}

export function NutritionPanel({
  weight,
  goal,
  macros,
  onWeightChange,
  onGoalChange,
}: NutritionPanelProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <MacroCalculator
          weight={weight}
          goal={goal}
          onWeightChange={onWeightChange}
          onGoalChange={onGoalChange}
        />
      </div>

      <aside className="rounded-3xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-foreground">
            Reparto del día
          </h2>
          <Apple className="size-4 text-pulse" aria-hidden="true" />
        </div>

        <ul className="mt-4 divide-y divide-line/70">
          {mealPlan.map((meal) => {
            const mealCalories = Math.round(macros.calories * meal.share)
            const mealProtein = Math.round(macros.protein * meal.share)

            return (
              <li
                key={meal.name}
                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-foreground">
                    {meal.name}{' '}
                    <span className="font-semibold text-muted">
                      · {meal.time}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {meal.hint}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-black text-foreground">
                    {formatNumber(mealCalories)} kcal
                  </p>
                  <p className="text-[11px] font-bold text-muted">
                    {mealProtein} g de proteína
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Reparto orientativo en cuatro comidas. Ajusta las porciones según tu
          entreno del día.
        </p>
      </aside>
    </div>
  )
}
