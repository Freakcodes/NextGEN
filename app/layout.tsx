import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NxtGen Properties - Find Your Dream Home',
  description: 'Discover premium properties across India. Buy, rent, or invest in residential and commercial real estate.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
