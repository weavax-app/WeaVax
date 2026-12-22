import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteTitle = 'WeaVax Core · Productividad, hábitos, rutinas, 1RM, nutrición y agenda'
const siteDescription =
  'WeaVax Core es el companion de rendimiento que reúne tus hábitos, rutinas, marcas de 1RM, nutrición y agenda sincronizada en un solo lugar.'

export const metadata: Metadata = {
  metadataBase: new URL('https://core.weavax.link'),
  title: {
    default: siteTitle,
    template: '%s · WeaVax Core',
  },
  description: siteDescription,
  applicationName: 'WeaVax Core',
  keywords: [
    'WeaVax Core',
    'productividad',
    'hábitos',
    'rutinas',
    '1RM',
    'nutrición',
    'agenda sincronizada',
  ],
  alternates: {
    canonical: 'https://core.weavax.link/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://core.weavax.link/',
    siteName: 'WeaVax Core',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/core.png',
        width: 1024,
        height: 1024,
        alt: 'WeaVax Core',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
    images: ['/core.png'],
  },
  icons: {
    icon: '/core.png',
    apple: '/core.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} bg-background`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
