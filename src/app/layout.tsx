import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Jake — Military Service Dog',
  description: 'A tribute to Jake, a loyal and decorated military service dog who served with honor.',
  openGraph: {
    title: 'Jake — Military Service Dog',
    description: 'A tribute to Jake, a loyal and decorated military service dog.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-mil-dark text-mil-offwhite">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
