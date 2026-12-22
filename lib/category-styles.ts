import type { BlockCategory } from '@/lib/core-data'

export const categoryStyles: Record<
  BlockCategory,
  { dot: string; chip: string }
> = {
  entreno: {
    dot: 'bg-brand',
    chip: 'border-brand/30 bg-brand/15 text-brand',
  },
  nutricion: {
    dot: 'bg-pulse',
    chip: 'border-pulse/30 bg-pulse/15 text-pulse',
  },
  foco: {
    dot: 'bg-foreground',
    chip: 'border-foreground/20 bg-foreground/10 text-foreground',
  },
  habitos: {
    dot: 'bg-brand-gradient',
    chip: 'border-line bg-brand/10 text-foreground',
  },
  descanso: {
    dot: 'bg-muted',
    chip: 'border-line bg-muted/10 text-muted',
  },
}
