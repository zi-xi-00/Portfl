import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'AirTac — Premium AC & HVAC Services in UAE',
  description:
    'AirTac provides professional AC installation, maintenance, and repair services across the UAE. Available 24/7. Call or WhatsApp us today.',
  keywords: 'AC repair UAE, HVAC Dubai, air conditioning maintenance, AC installation UAE, AirTac',
  openGraph: {
    title: 'AirTac — Premium AC & HVAC Services in UAE',
    description: 'Professional AC installation, maintenance, and repair services across the UAE.',
    url: 'https://airtac.ae',
    siteName: 'AirTac',
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AirTac — Premium AC & HVAC Services in UAE',
    description: 'Professional AC installation, maintenance, and repair services across the UAE.',
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://airtac.ae'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  )
}
