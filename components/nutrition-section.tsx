'use client'

import { useState } from 'react'
import { MacroCalculator } from '@/components/tools/macro-calculator'
import { mealPlan } from '@/lib/core-data'
import {
  computeMacros,
  formatNumber,
  type NutritionGoal,
} from '@/lib/metrics'

export function NutritionSection() {
  const [weight, setWeight] = useState(72)
  const [goal, setGoal] = useState<NutritionGoal>('mantenimiento')
  const macros = computeMacros(weight, goal)

  return (
    <section id="nutricion" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pulse">
              Módulo Nutrición
            </p>
            <h2 className="text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Come a favor de tu entrenamiento.
            </h2>
            <p className="text-pretty text-base leading-relaxed text-muted">
              Calcula tus macros según tu peso y tu objetivo, y repártelos entre
              las comidas del día para que la proteína no dependa de la suerte.
            </p>

            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-foreground">
                  Reparto del día
                </h3>
                <span className="text-[11px] font-semibold text-muted">
                  Sobre {formatNumber(macros.calories)} kcal
                </span>
              </div>
              <ul className="mt-3 divide-y divide-line/70">
                {mealPlan.map((meal) => (
                  <li
                    key={meal.name}
                    className="flex items-start gap-3 py-3 first:pt-0.5 last:pb-0.5"
                  >
                    <span className="w-11 shrink-0 pt-0.5 text-xs font-bold text-muted">
                      {meal.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-foreground">
                        {meal.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {meal.hint}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-line bg-background px-2 py-1 text-[11px] font-extrabold text-foreground">
                      {Math.round(meal.share * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MacroCalculator
              weight={weight}
              goal={goal}
              onWeightChange={setWeight}
              onGoalChange={setGoal}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
