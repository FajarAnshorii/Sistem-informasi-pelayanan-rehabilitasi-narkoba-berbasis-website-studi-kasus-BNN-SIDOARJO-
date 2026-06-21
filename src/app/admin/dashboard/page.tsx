import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import Link from 'next/link'

async function getDashboardData() {
  const [total, menunggu, diterima, ditolak, selesai, recent] = await Promise.all([
    prisma.pendaftarRehabilitasi.count(),
    prisma.pendaftarRehabilitasi.count({ where: { status: 'MENUNGGU' } }),
    prisma.pendaftarRehabilitasi.count({ where: { status: 'DITERIMA' } }),
    prisma.pendaftarRehabilitasi.count({ where: { status: 'DITOLAK' } }),
    prisma.pendaftarRehabilitasi.count({ where: { status: 'SELESAI' } }),
    prisma.pendaftarRehabilitasi.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
  ])

  return { total, menunggu, diterima, ditolak, selesai, recent }
}

export default async function DashboardPage() {
  const session = await getSession()
  const { total, menunggu, diterima, ditolak, selesai, recent } = await getDashboardData()

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Selamat datang, {session?.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard
          title="Total Pendaftaran"
          value={total}
          icon="users"
          bgColor="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Menunggu"
          value={menunggu}
          icon="clock"
          bgColor="bg-yellow-50"
          iconColor="text-yellow-600"
        />
        <StatCard
          title="Diterima"
          value={diterima}
          icon="check"
          bgColor="bg-green-50"
          iconColor="text-green-600"
        />
        <StatCard
          title="Ditolak"
          value={ditolak}
          icon="x"
          bgColor="bg-red-50"
          iconColor="text-red-600"
        />
        <StatCard
          title="Selesai"
          value={selesai}
          icon="flag"
          bgColor="bg-purple-50"
          iconColor="text-purple-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Link
          href="/admin/registrations/create"
          className="bg-white rounded-lg p-6 border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Tambah Pendaftaran</h3>
              <p className="text-sm text-gray-500">Input data manual</p>
            </div>
          </div>
        </Link>

        <Link
          href="/admin/registrations"
          className="bg-white rounded-lg p-6 border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Kelola Data</h3>
              <p className="text-sm text-gray-500">Lihat semua pendaftaran</p>
            </div>
          </div>
        </Link>

        <Link
          href="/admin/report"
          className="bg-white rounded-lg p-6 border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Cetak Laporan</h3>
              <p className="text-sm text-gray-500">Download laporan</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Registrations */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Pendaftaran Terbaru</h2>
          <Link
            href="/admin/registrations"
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Lihat Semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Nama</th>
                <th className="table-header">NIK</th>
                <th className="table-header">Layanan</th>
                <th className="table-header">Status</th>
                <th className="table-header">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={5} className="table-cell text-center text-gray-500 py-8">
                    Belum ada data pendaftaran
                  </td>
                </tr>
              ) : (
                recent.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="table-cell font-medium">{p.namaLengkap}</td>
                    <td className="table-cell">{p.nik}</td>
                    <td className="table-cell">
                      {p.jenisLayanan === 'rawat_inap' && 'Rawat Inap'}
                      {p.jenisLayanan === 'rawat_jalan' && 'Rawat Jalan'}
                      {p.jenisLayanan === 'konseling' && 'Konseling'}
                    </td>
                    <td className="table-cell">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="table-cell">
                      {new Date(p.tanggalDaftar).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  bgColor,
  iconColor,
}: {
  title: string
  value: number
  icon: string
  bgColor: string
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <div className="flex items-center">
        <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center mr-3`}>
          {icon === 'users' && (
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
          {icon === 'clock' && (
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {icon === 'check' && (
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          {icon === 'x' && (
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {icon === 'flag' && (
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
          )}
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{title}</p>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    MENUNGGU: 'badge-waiting',
    DITERIMA: 'badge-accepted',
    DITOLAK: 'badge-rejected',
    SELESAI: 'badge-completed',
  }

  const labels: Record<string, string> = {
    MENUNGGU: 'Menunggu',
    DITERIMA: 'Diterima',
    DITOLAK: 'Ditolak',
    SELESAI: 'Selesai',
  }

  return (
    <span className={`badge ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {labels[status] || status}
    </span>
  )
}
