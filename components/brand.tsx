import Image from 'next/image'

type CoreLogoProps = {
  className?: string
  priority?: boolean
  decorative?: boolean
}

export function CoreLogo({
  className = 'size-9',
  priority = false,
  decorative = true,
}: CoreLogoProps) {
  return (
    <Image
      src="/core.png"
      alt={decorative ? '' : 'WeaVax Core'}
      width={256}
      height={256}
      priority={priority}
      className={`object-contain ${className}`}
    />
  )
}

type BrandLockupProps = {
  compact?: boolean
  className?: string
}

export function BrandLockup({ compact = false, className = '' }: BrandLockupProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CoreLogo className={compact ? 'size-7' : 'size-8'} priority />
      <span
        className={`font-black tracking-tight text-foreground ${
          compact ? 'text-base' : 'text-lg'
        }`}
      >
        WeaVax <span className="text-brand-gradient">Core</span>
      </span>
    </span>
  )
}

type PulseLineProps = {
  id: string
  className?: string
  animate?: boolean
}

export function PulseLine({ id, className = '', animate = false }: PulseLineProps) {
  return (
    <svg
      viewBox="0 0 600 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-10 w-full ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D900FF" />
          <stop offset="0.5" stopColor="#1E1BFF" />
          <stop offset="1" stopColor="#00E5FF" />
        </linearGradient>
      </defs>
      <path
        d="M0 24H238L250 24L260 11L271 37L282 4L293 42L303 24H600"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className={animate ? 'pulse-path' : undefined}
      />
    </svg>
  )
}
