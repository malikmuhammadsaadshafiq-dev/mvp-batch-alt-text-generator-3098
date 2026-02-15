import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AltText Pro - Batch Alt-Text Generator',
  description: 'Generate accurate, descriptive alt-text for accessibility compliance and SEO optimization',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}