'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logoutAction } from '@/app/login/actions'

interface JWTPayload {
  userId: string
  email: string
  name: string
  role: string
  nik?: string | null
}

interface HeaderProps {
  session: JWTPayload | null
}

const baseNavigation = [
  { name: 'Beranda', href: '/' },
  { name: 'Profil', href: '/profile' },
  { name: 'Info Rehabilitasi', href: '/rehabilitation-information' },
  { name: 'Alur Layanan', href: '/service-flow' },
  { name: 'Pendaftaran', href: '/registration' },
  { name: 'Kontak', href: '/contact' },
]

export default function Header({ session }: HeaderProps) {
  const pathname = usePathname()

  // Dynamically build navigation links based on authentication
  const navigation = [...baseNavigation]
  if (session) {
    navigation.push({ name: 'Berkas', href: '/berkas' })
  }

  const handleLogout = async () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      await logoutAction()
    }
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Title */}
          <Link href="/" className="flex items-center space-x-3">
            <img src="/logo/logo-bnn.png" alt="Logo BNNK Sidoarjo" className="h-10 w-auto rounded" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-gray-900">BNN Sidoarjo</h1>
              <p className="text-xs text-gray-500">Layanan Rehabilitasi</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8DF08]/20 text-gray-900 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}

            {session ? (
              <div className="flex items-center space-x-3 ml-4">
                <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                  Hi, {session.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-1.5 border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="ml-4 px-4 py-2 bg-[#F8DF08] text-gray-900 text-sm font-semibold rounded-lg hover:bg-[#e0c907] transition-colors"
              >
                Masuk
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <MobileMenu pathname={pathname} session={session} onLogout={handleLogout} />
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav pathname={pathname} navigation={navigation} />
    </header>
  )
}

function MobileMenu({ 
  pathname, 
  session, 
  onLogout 
}: { 
  pathname: string
  session: JWTPayload | null
  onLogout: () => void 
}) {
  return (
    <div className="lg:hidden flex items-center space-x-2">
      {session ? (
        <button
          onClick={onLogout}
          className="px-3 py-1.5 border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors"
        >
          Keluar
        </button>
      ) : (
        <Link
          href="/login"
          className="px-3 py-1.5 bg-[#F8DF08] text-gray-900 text-sm font-semibold rounded-lg hover:bg-[#e0c907] transition-colors"
        >
          Masuk
        </Link>
      )}
      <label className="btn-mobile-menu cursor-pointer lg:hidden">
        <input type="checkbox" id="mobile-menu-toggle" className="hidden peer" />
        <div className="p-2 rounded-md hover:bg-gray-100">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </label>
    </div>
  )
}

function MobileNav({ pathname, navigation }: { pathname: string; navigation: Array<{ name: string; href: string }> }) {
  return (
    <div className="lg:hidden hidden peer-checked:block border-t border-gray-200 bg-white">
      <div className="px-4 py-3 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive
                  ? 'bg-[#F8DF08]/20 text-gray-900 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
