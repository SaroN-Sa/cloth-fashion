import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Buchi Fashion Design',
  description: 'Threads of Success, Fabric of Legacy — Ethiopian Fashion',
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
