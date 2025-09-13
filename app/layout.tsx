import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AuthProvider from '@/components/AuthProvider'
import CartProvider from '@/components/CartProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Custom Furniture | Find comfort & style | Buy & Custom furniture online',
  description: 'Bring home designer furniture @ wallet-friendly prices. Now custom furniture or buy furniture online with the freedom to return or sell-back anytime.',
  keywords: 'custom furniture, buy furniture, designer furniture, furniture online, custom design',
  authors: [{ name: 'Custom Furniture Co.' }],
  openGraph: {
    title: 'Custom Furniture | Find comfort & style | Buy & Custom furniture online',
    description: 'Bring home designer furniture @ wallet-friendly prices. Now custom furniture or buy furniture online with the freedom to return or sell-back anytime.',
    type: 'website',
    images: ['/images/Furlenco2.0_LOGO-EMBLEM-LOW-25.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/images/app_icon.jpeg" type="image/x-icon" />
        <link rel="apple-touch-icon" sizes="57x57" href="/images/app_icon_1.jpeg" />
        <link rel="apple-touch-icon" sizes="60x60" href="/images/app_icon_6.jpeg" />
        <link rel="apple-touch-icon" sizes="72x72" href="/images/app_icon_12.jpeg" />
        <link rel="apple-touch-icon" sizes="76x76" href="/images/app_icon_2.jpeg" />
        <link rel="apple-touch-icon" sizes="114x114" href="/images/app_icon_3.jpeg" />
        <link rel="apple-touch-icon" sizes="120x120" href="/images/app_icon_4.jpeg" />
        <link rel="apple-touch-icon" sizes="144x144" href="/images/app_icon.jpeg" />
        <link rel="apple-touch-icon" sizes="152x152" href="/images/app_icon_5.jpeg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/app_icon_7.jpeg" />
        <link rel="icon" type="image/jpeg" href="/images/app_icon_9.jpeg" sizes="16x16" />
        <link rel="icon" type="image/jpeg" href="/images/app_icon_8.jpeg" sizes="32x32" />
        <link rel="icon" type="image/jpeg" href="/images/app_icon_11.jpeg" sizes="96x96" />
        <link rel="icon" type="image/jpeg" href="/images/app_icon_10.jpeg" sizes="192x192" />
        <meta name="theme-color" content="#069BAA" />
        <meta name="msapplication-navbutton-color" content="#069BAA" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Custom Furniture" />
        <meta name="full-screen" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <div id="__next">
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
