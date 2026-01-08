import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mexico Trade Data - Import Export Intelligence',
  description: 'Access verified Mexico trade data and global shipment insights to analyze markets, identify buyers, benchmark competitors.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white">{children}</body>
    </html>
  )
}
