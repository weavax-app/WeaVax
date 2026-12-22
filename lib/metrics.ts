export type NutritionGoal = 'definicion' | 'mantenimiento' | 'volumen'

export const nutritionGoalLabels: Record<NutritionGoal, string> = {
  definicion: 'Definición',
  mantenimiento: 'Mantenimiento',
  volumen: 'Volumen',
}

export const nutritionGoals: NutritionGoal[] = ['definicion', 'mantenimiento', 'volumen']

export const oneRmPercentages = [
  { pct: 100, reps: '1' },
  { pct: 95, reps: '2' },
  { pct: 90, reps: '4' },
  { pct: 85, reps: '6' },
  { pct: 80, reps: '8' },
  { pct: 75, reps: '10' },
  { pct: 70, reps: '12' },
] as const

export function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2
}

export function estimateOneRm(weightKg: number, reps: number): number {
  if (!Number.isFinite(weightKg) || weightKg <= 0) return 0
  const cleanReps = Math.min(Math.max(Math.round(reps), 1), 15)
  const raw = cleanReps === 1 ? weightKg : weightKg * (1 + cleanReps / 30)
  return roundToHalf(raw)
}

export function formatKg(value: number): string {
  return `${value.toFixed(1).replace('.', ',')} kg`
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(value)
}

export type MacroTargets = {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export function computeMacros(weightKg: number, goal: NutritionGoal): MacroTargets {
  const safeWeight = Math.min(
    Math.max(Number.isFinite(weightKg) ? weightKg : 70, 40),
    160,
  )

  const settings = {
    definicion: { kcalPerKg: 27, proteinPerKg: 2.2, fatPerKg: 0.8 },
    mantenimiento: { kcalPerKg: 32, proteinPerKg: 1.8, fatPerKg: 0.9 },
    volumen: { kcalPerKg: 35, proteinPerKg: 1.8, fatPerKg: 1 },
  }[goal]

  const calories = Math.round(safeWeight * settings.kcalPerKg)
  const protein = Math.round(safeWeight * settings.proteinPerKg)
  const fat = Math.round(safeWeight * settings.fatPerKg)
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4))

  return { calories, protein, carbs, fat }
}
