
// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Grafine Stores – Power Tools, Solar & More in Kenya',
    template: '%s | Grafine Stores',
  },
  description: 'Shop power tools, solar lights, CCTV cameras and more in Kenya. Fast delivery to Nairobi and nationwide.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <CartDrawer />
        <main>{children}
          <Analytics />
        </main>
        <Footer />
      </body>
    </html>
  )
}