import type { Metadata } from 'next'
import { Sora, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/layout/CookieBanner'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Material Fontanería Córdoba | Industrias Lekue - Bridas y Latón',
  description:
    'Especialistas en material fontanería Córdoba. Bridas, repuestos fontanería, latón y piezas fontanería. Suministro profesional para fontaneros.',
  keywords:
    'material fontaneria cordoba, bridas, repuestos fontaneria cordoba, laton cordoba, piezas de fontaneria cordoba, industrias lekue',
  authors: [{ name: 'Industrias Lekue' }],
  creator: 'Industrias Lekue',
  publisher: 'Industrias Lekue',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://www.industriaslekue.com/',
    siteName: 'Industrias Lekue',
    title: 'Material Fontanería Córdoba | Industrias Lekue - Bridas y Latón',
    description:
      'Especialistas en material fontanería Córdoba. Bridas, repuestos fontanería, latón y piezas fontanería. Suministro profesional para fontaneros.',
    images: [
      {
        url: 'https://www.industriaslekue.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrias Lekue - Material Fontanería Córdoba',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Material Fontanería Córdoba | Industrias Lekue',
    description:
      'Especialistas en material fontanería Córdoba. Bridas, repuestos fontanería, latón y piezas fontanería.',
    images: ['https://www.industriaslekue.com/og-image.jpg'],
  },
  metadataBase: new URL('https://www.industriaslekue.com'),
  alternates: {
    canonical: 'https://www.industriaslekue.com/',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.industriaslekue.com/#business',
      name: 'Industrias Lekue',
      description:
        'Especialistas en suministro de material fontanería Córdoba para profesionales. Bridas, repuestos y piezas de fontanería.',
      url: 'https://www.industriaslekue.com/',
      telephone: '+34957201901',
      email: 'lekue@industriaslekue.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Pl. Industrial la Torrecilla, 0',
        addressLocality: 'Córdoba',
        postalCode: '14013',
        addressCountry: 'ES',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          opens: '09:00',
          closes: '13:00',
        },
      ],
    },
    {
      '@type': 'Store',
      '@id': 'https://www.industriaslekue.com/#store',
      name: 'Industrias Lekue',
      url: 'https://www.industriaslekue.com/',
      hasMap: 'https://maps.google.com/?q=Pl.+Industrial+la+Torrecilla,+Córdoba',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${sora.variable} ${sourceSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        <meta name="theme-color" content="#0f0f23" />
      </head>
      <body className="bg-bg text-text-main font-body antialiased">
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
