import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sistem Informasi Layanan Rehabilitasi BNN Sidoarjo',
  description: 'Website informasi layanan rehabilitasi narkoba Badan Narkotika Nasional Kabupaten Sidoarjo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
