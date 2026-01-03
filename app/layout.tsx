import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Source_Serif_4 } from 'next/font/google'

// ✅ sirf Google Fonts se wahi import karo jo waha available hai
const sourceSerif = Source_Serif_4({
  weight: ["200","300","400","500","600","700","800","900"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${sourceSerif.className}`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
