'use client'

import { Minus, Plus, Save } from 'lucide-react'
import {
  estimateOneRm,
  formatKg,
  oneRmPercentages,
  roundToHalf,
} from '@/lib/metrics'

const MIN_WEIGHT = 20
const MAX_WEIGHT = 260
const WEIGHT_STEP = 2.5
const repOptions = Array.from({ length: 12 }, (_, index) => index + 1)

type OneRmCalculatorProps = {
  weight: number
  reps: number
  onWeightChange: (value: number) => void
  onRepsChange: (value: number) => void
  exercises?: string[]
  exercise?: string
  onExerciseChange?: (value: string) => void
  onSave?: () => void
  savedMessage?: string | null
}

function clampWeight(value: number) {
  return roundToHalf(Math.min(MAX_WEIGHT, Math.max(MIN_WEIGHT, value)))
}

export function OneRmCalculator({
  weight,
  reps,
  onWeightChange,
  onRepsChange,
  exercises,
  exercise,
  onExerciseChange,
  onSave,
  savedMessage,
}: OneRmCalculatorProps) {
  const oneRm = estimateOneRm(weight, reps)

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-black text-foreground">
          Calculadora de 1RM
        </h3>
        <span className="rounded-full border border-pulse/30 bg-pulse/10 px-2.5 py-1 text-[11px] font-bold text-pulse">
          Fórmula de Epley
        </span>
      </div>

      {exercises && onExerciseChange ? (
        <label className="mt-5 block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Ejercicio
          </span>
          <select
            value={exercise}
            onChange={(event) => onExerciseChange(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm font-bold text-foreground"
          >
            {exercises.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Peso levantado
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onWeightChange(clampWeight(weight - WEIGHT_STEP))}
              aria-label="Restar 2,5 kg"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-background text-foreground transition-colors hover:border-brand/60"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <p className="text-3xl font-black tracking-tight text-foreground">
              {weight.toFixed(1).replace('.', ',')}{' '}
              <span className="text-base font-bold text-muted">kg</span>
            </p>
            <button
              type="button"
              onClick={() => onWeightChange(clampWeight(weight + WEIGHT_STEP))}
              aria-label="Sumar 2,5 kg"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-background text-foreground transition-colors hover:border-brand/60"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <input
            type="range"
            min={MIN_WEIGHT}
            max={MAX_WEIGHT}
            step={WEIGHT_STEP}
            value={weight}
            onChange={(event) => onWeightChange(Number(event.target.value))}
            aria-label="Peso levantado en kilogramos"
            className="mt-4 w-full"
          />
          <div className="mt-1 flex justify-between text-[10px] font-bold text-muted">
            <span>20 kg</span>
            <span>260 kg</span>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Repeticiones completadas
          </p>
          <div
            role="group"
            aria-label="Repeticiones completadas"
            className="mt-2 grid grid-cols-6 gap-1.5"
          >
            {repOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === reps}
                onClick={() => onRepsChange(option)}
                className={`h-10 rounded-xl border text-sm font-extrabold transition-colors ${
                  option === reps
                    ? 'border-brand bg-brand text-white'
                    : 'border-line bg-background text-muted hover:border-brand/50 hover:text-foreground'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-background p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              1RM estimado
            </p>
            <p
              aria-live="polite"
              className="mt-1 text-5xl font-black leading-none tracking-tight text-brand-gradient"
            >
              {oneRm.toFixed(1).replace('.', ',')}
              <span className="ml-1.5 text-xl font-bold text-foreground">
                kg
              </span>
            </p>
          </div>
          {onSave ? (
            <button
              type="button"
              onClick={onSave}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-brand/85"
            >
              <Save className="size-4" aria-hidden="true" />
              Guardar marca
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {reps === 1
            ? 'Has registrado una repetición máxima directa.'
            : `Con ${formatKg(weight)} × ${reps} repeticiones: peso × (1 + repeticiones ÷ 30).`}
        </p>
        {savedMessage ? (
          <p role="status" className="mt-2 text-xs font-bold text-pulse">
            {savedMessage}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-sm font-extrabold text-foreground">
            Cargas por porcentaje
          </h4>
          <span className="text-[11px] font-semibold text-muted">
            Redondeado a 0,5 kg
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {oneRmPercentages.map(({ pct }) => {
            const load = roundToHalf((oneRm * pct) / 100)

            return (
              <li
                key={pct}
                className="grid grid-cols-[2.75rem_1fr_5.25rem] items-center gap-3"
              >
                <span
                  className={`text-xs font-extrabold ${
                    pct === 100 ? 'text-brand' : 'text-muted'
                  }`}
                >
                  {pct}%
                </span>
                <span className="h-2 overflow-hidden rounded-full bg-background">
                  <span
                    className={`block h-full rounded-full ${
                      pct === 100 ? 'bg-brand-gradient' : 'bg-brand/45'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="text-right text-xs font-black text-foreground">
                  {formatKg(load)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
