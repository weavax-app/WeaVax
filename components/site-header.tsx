'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Menu, X } from 'lucide-react'
import { BrandLockup } from '@/components/brand'
import { SITE } from '@/lib/site'

const sectionLinks = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#1rm', label: '1RM' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#nutricion', label: 'Nutrición' },
  { href: '#faq', label: 'Preguntas' },
]

type SiteHeaderProps = {
  variant?: 'site' | 'app'
}

export function SiteHeader({ variant = 'site' }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const isSite = variant === 'site'

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-lg"
          aria-label="WeaVax Core, ir al inicio"
        >
          <BrandLockup />
        </Link>

        {isSite ? (
          <nav aria-label="Secciones" className="hidden items-center gap-7 lg:flex">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : (
          <nav
            aria-label="Navegación del companion"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              className="text-sm font-semibold text-muted transition-colors hover:text-foreground"
            >
              Portal
            </Link>
            <Link
              href="/#modulos"
              className="text-sm font-semibold text-muted transition-colors hover:text-foreground"
            >
              Módulos
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={SITE.parentUrl}
            className="hidden items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-foreground sm:inline-flex"
            aria-label="Ir a WeaVax, la Casa Matriz"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            WeaVax
          </a>

          {isSite ? (
            <Link
              href="/panel"
              className="inline-flex items-center rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-brand/85"
            >
              Abrir Core
            </Link>
          ) : null}

          {isSite ? (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-line text-foreground lg:hidden"
            >
              {open ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>
      </div>

      {isSite && open ? (
        <div id="mobile-nav" className="border-t border-line bg-background px-4 py-4 lg:hidden">
          <nav aria-label="Secciones" className="flex flex-col gap-1">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE.parentUrl}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              WeaVax
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
