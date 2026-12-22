'use client'

import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import { OneRmCalculator } from '@/components/tools/one-rm-calculator'
import { initialRecords } from '@/lib/core-data'
import { formatKg } from '@/lib/metrics'

export function OneRmSection() {
  const [weight, setWeight] = useState(82.5)
  const [reps, setReps] = useState(6)
  const bestRecord = Math.max(...initialRecords.map((record) => record.oneRm))

  return (
    <section id="1rm" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pulse">
              Módulo 1RM
            </p>
            <h2 className="text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Tu marca máxima, sin adivinar.
            </h2>
            <p className="text-pretty text-base leading-relaxed text-muted">
              Ajusta el peso y las repeticiones: WeaVax Core estima tu 1RM con
              la fórmula de Epley y lo traduce en cargas de trabajo para cada
              porcentaje.
            </p>

            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-foreground">
                  Tus marcas guardadas
                </h3>
                <TrendingUp className="size-4 text-pulse" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-3.5">
                {initialRecords.map((record) => (
                  <li key={record.exercise}>
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <span className="font-bold text-foreground">
                        {record.exercise}
                      </span>
                      <span className="font-black text-foreground">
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
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <OneRmCalculator
              weight={weight}
              reps={reps}
              onWeightChange={setWeight}
              onRepsChange={setReps}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
