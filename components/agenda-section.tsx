import { Globe, Monitor, Smartphone } from 'lucide-react'
import { AgendaSchedule } from '@/components/agenda-schedule'

const devices = [
  { icon: Smartphone, label: 'Móvil' },
  { icon: Globe, label: 'Web' },
  { icon: Monitor, label: 'Escritorio' },
]

export function AgendaSection() {
  return (
    <section id="agenda" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
              Módulo Agenda sincronizada
            </p>
            <h2 className="text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Una semana, tres dispositivos, cero duplicados.
            </h2>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted">
              Cambia la rutina del martes en el móvil y mírala en el escritorio
              antes de salir de casa. Comidas, foco y hábitos viven en la misma
              agenda.
            </p>
          </div>

          <ul
            aria-label="Dispositivos sincronizados"
            className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end"
          >
            {devices.map((device) => (
              <li
                key={device.label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-bold text-foreground"
              >
                <device.icon className="size-4 text-pulse" aria-hidden="true" />
                {device.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <AgendaSchedule />
        </div>
      </div>
    </section>
  )
}
