import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Ernest - Développeur Web | React, Next.js',
  description: 'Portfolio d\'Ernest, étudiant en première année passionné par le développement web. Découvrez mes projets et compétences en React, Next.js et technologies modernes.',
  generator: 'v0.app',
  keywords: ['développeur web', 'React', 'Next.js', 'portfolio', 'web développement'],
  authors: [{ name: 'Ernest' }],
  icons: {
    icon: [
      {
        url: '/Ernest.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/Ernest.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/Ernest.jpeg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/Ernest.jpeg',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  openGraph: {
    title: 'Ernest - Développeur Web',
    description: 'Découvrez mon portfolio et mes projets web',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
