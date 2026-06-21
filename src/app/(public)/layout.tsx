import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getSession } from '@/lib/auth'

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header session={session} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}
