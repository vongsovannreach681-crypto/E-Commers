import React from "react"
import type { Metadata, Viewport } from 'next'
import { Kantumruy_Pro } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { StoreProvider } from '@/lib/store'
import { Toaster } from 'sonner'
import './globals.css'

const kantumruyPro = Kantumruy_Pro({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["khmer", "latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Reach E-commerce | ហាងលក់អនឡាញ',
  description: 'ទិញទំនិញអនឡាញដ៏ល្អបំផុតនៅកម្ពុជា - អាហារ និងភេសជ្ជៈ',
  generator: 'v0.app',
  keywords: ['e-commerce', 'cambodia', 'online shopping', 'food', 'drinks'],
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="km" suppressHydrationWarning>
      <body className={`${kantumruyPro.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <StoreProvider>
            {children}
            <Toaster richColors position="top-center" />
          </StoreProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
