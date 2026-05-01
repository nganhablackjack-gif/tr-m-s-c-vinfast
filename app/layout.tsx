import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Trạm Sạc VinFast - TP Hồ Chí Minh | Bản đồ trạm sạc xe điện',
  description: 'Tìm và xem vị trí tất cả các trạm sạc VinFast tại Thành phố Hồ Chí Minh. Bản đồ tương tác với thông tin chi tiết về loại cổng sạc.',
  generator: 'v0.app',
  keywords: ['trạm sạc', 'VinFast', 'xe điện', 'TPHCM', 'sạc pin'],
  openGraph: {
    title: 'Trạm Sạc VinFast - TP Hồ Chí Minh',
    description: 'Bản đồ tương tác tất cả trạm sạc VinFast tại Hồ Chí Minh',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="bg-white">
      <body className="font-sans antialiased bg-gradient-to-b from-white to-gray-50">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
