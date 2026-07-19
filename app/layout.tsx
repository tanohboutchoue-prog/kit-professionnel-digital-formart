import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Digital FormArt - Software Kit | Formations Sage',
  description:
    'Accédez à des formations professionnelles sur les logiciels Sage, des outils prêts à l’emploi et une bibliothèque complète de ressources comptables, fiscales et RH. Logiciels et outils inclus à vie.',
  icons: {
    icon: '/images/logo_fond.jpeg',
  },
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
