import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tesla Energy Institute | Continuing Tesla\'s Vision',
  description: 'Dedicated to completing Nikola Tesla\'s vision of wireless energy transmission and sustainable power for all humanity. Join us in advancing breakthrough research inspired by the greatest inventor.',
  keywords: ['Nikola Tesla', 'wireless energy', 'Tesla coil', 'sustainable energy', 'research institute', 'energy innovation', 'free energy'],
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Tesla Energy Institute',
    description: 'Continuing Nikola Tesla\'s Vision of Wireless Energy',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
