import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { WebSiteStructuredData, OrganizationStructuredData, ServiceStructuredData } from '@/components/seo/structured-data'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Professional Translation Services | JoyTrans - AI-Powered with Human Verification in 150+ Languages',
  description: 'Professional AI-powered translation services with expert human verification. Enterprise-grade accuracy for businesses in 150+ languages. Custom solutions combining AI efficiency with human expertise. Available for projects of any size.',
  keywords: 'professional translation services, AI translation, human verification, 150 languages, business translation, document translation, instant translation, translation platform, enterprise translation, certified translators, multilingual SEO, localization services, technical translation, legal translation, medical translation, financial translation',
  authors: [{ name: 'JoyTrans Team' }],
  creator: 'JoyTrans',
  publisher: 'JoyTrans',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  alternates: {
    canonical: 'https://joytrans.com',
    languages: {
      'en': 'https://joytrans.com',
      'es': 'https://joytrans.com/es',
      'de': 'https://joytrans.com/de',
      'fr': 'https://joytrans.com/fr',
      'zh': 'https://joytrans.com/zh',
      'ja': 'https://joytrans.com/ja',
    }
  },
  openGraph: {
    title: 'Professional Translation Services | JoyTrans - 150+ Languages',
    description: 'Professional AI-powered translation services with human verification in 150+ languages. Enterprise-grade accuracy, custom solutions, 24/7 support.',
    type: 'website',
    locale: 'en_US',
    url: 'https://joytrans.com',
    siteName: 'JoyTrans',
    images: [
      {
        url: '/images/joytrans-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'JoyTrans - Professional Translation Services',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Translation Services | JoyTrans - 150+ Languages',
    description: 'AI-powered translation with human verification in 150+ languages. Enterprise accuracy, custom solutions.',
    images: ['/images/joytrans-twitter-card.jpg'],
    creator: '@joytrans'
  },
  verification: {
    google: 'your-google-verification-code',
    bing: 'your-bing-verification-code'
  },
  category: 'business'
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//cdn.joytrans.com" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <WebSiteStructuredData />
        <OrganizationStructuredData />
        <ServiceStructuredData />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}