import { AgendaSchedule } from '@/components/agenda-schedule'

export function AgendaPanel() {
  return (
    <div className="space-y-5">
      <div className="max-w-2xl space-y-2">
        <h2 className="text-lg font-black text-foreground">
          Agenda de la semana
        </h2>
        <p className="text-sm leading-relaxed text-muted">
          Elige un día para ver sus bloques. En la app, la agenda se sincroniza
          entre móvil, web y escritorio.
        </p>
      </div>
      <AgendaSchedule />
    </div>
  )
}
