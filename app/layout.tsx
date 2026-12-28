import './global.css'
import type { Metadata } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans_KR } from 'next/font/google'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { baseUrl } from './sitemap'
import { getDictionary } from './i18n/dictionaries'
import { getLocale } from './i18n/get-locale'

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans-kr',
  display: 'swap',
  // The Korean font ships as hundreds of slices; preloading fetches all of them.
  preload: false,
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Yoon Lee · Operations Analyst',
    template: '%s · Yoon Lee',
  },
  description:
    'Waterloo optimization graduate looking for an Operations Analyst role in Toronto. Projects in optimization, Power BI, and simulation.',
  openGraph: {
    title: 'Yoon Lee · Operations Analyst',
    description:
      'Waterloo optimization graduate looking for an Operations Analyst role in Toronto. Projects in optimization, Power BI, and simulation.',
    url: baseUrl,
    siteName: 'Yoon Lee · Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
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
}

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const t = getDictionary(locale)

  return (
    <html
      lang={locale}
      className={cx(
        'text-neutral-900 bg-neutral-50 dark:text-neutral-100 dark:bg-neutral-950',
        ibmPlexSansKr.variable,
        ibmPlexMono.variable
      )}
    >
      <body
        className={cx(
          ibmPlexSansKr.className,
          'antialiased max-w-2xl mx-4 mt-8 lg:mx-auto'
        )}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:underline focus:underline-offset-4"
        >
          {t.nav.skip}
        </a>
        <div className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
          <Navbar locale={locale} />
          <main id="content">{children}</main>
          <Footer locale={locale} />
          <Analytics />
          <SpeedInsights />
        </div>
      </body>
    </html>
  )
}
