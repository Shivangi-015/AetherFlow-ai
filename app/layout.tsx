import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'AetherFlow AI — Intelligent Data Automation',
  description:
    'AetherFlow AI turns natural language into production-grade data pipelines. Automate ingestion, transformation, and delivery with a single intelligent platform.',
  generator: 'v0.app',
  openGraph: {
    title: 'AetherFlow AI — Intelligent Data Automation',
    description:
      'Turn natural language into production-grade data pipelines. Automate ingestion, transformation, and delivery.',
    type: 'website',
    siteName: 'AetherFlow AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AetherFlow AI — Intelligent Data Automation',
    description:
      'Turn natural language into production-grade data pipelines.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#172B36',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} bg-background scroll-smooth`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
