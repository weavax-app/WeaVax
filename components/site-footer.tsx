import Link from 'next/link'
import { ArrowLeft, MoveUpRight } from 'lucide-react'
import { BrandLockup } from '@/components/brand'
import { SITE } from '@/lib/site'

const legalLinks = [
  { href: SITE.privacyUrl, label: 'Privacidad' },
  { href: SITE.termsUrl, label: 'Condiciones' },
  { href: SITE.deleteAccountUrl, label: 'Eliminar cuenta' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <Link href="/" className="inline-flex rounded-lg" aria-label="WeaVax Core, inicio">
              <BrandLockup compact />
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Companion de productividad, hábitos, rutinas, 1RM, nutrición y agenda
              sincronizada. Parte del ecosistema{' '}
              <a
                href={SITE.parentUrl}
                className="font-semibold text-foreground transition-colors hover:text-brand"
              >
                WeaVax
              </a>
              .
            </p>
            <p className="text-xs text-muted">
              © 2026 WeaVax Core · Cochabamba, Bolivia.
            </p>
          </div>

          <nav
            aria-label="Legal y ecosistema WeaVax"
            className="flex flex-col gap-3 sm:items-end"
          >
            <a
              href={SITE.parentUrl}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground transition-colors hover:text-brand"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Casa Matriz · WeaVax
            </a>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <MoveUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
