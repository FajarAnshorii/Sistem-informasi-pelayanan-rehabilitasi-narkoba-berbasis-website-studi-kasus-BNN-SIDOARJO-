import { prisma } from '@/lib/prisma'
import Link from 'next/link'

async function getRegistrations(search?: string, status?: string) {
  const where: Record<string, unknown> = {}

  if (search) {
    where.OR = [
      { namaLengkap: { contains: search } },
      { nik: { contains: search } },
    ]
  }

  if (status && status !== 'all') {
    where.status = status
  }

  return prisma.pendaftarRehabilitasi.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  })
}

export default async function RegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string }>
}) {
  const params = await searchParams
  const search = params.search
  const status = params.status
  const registrations = await getRegistrations(search, status)

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Pendaftaran</h1>
          <p className="text-gray-600">Kelola data pendaftaran rehabilitasi</p>
        </div>
        <Link
          href="/admin/registrations/create"
          className="mt-4 md:mt-0 btn-primary inline-flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Tambah Data
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <form method="get" className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Cari nama atau NIK..."
              className="input-field"
            />
          </div>
          <div className="w-full md:w-48">
            <select
              name="status"
              defaultValue={status || 'all'}
              className="input-field"
            >
              <option value="all">Semua Status</option>
              <option value="MENUNGGU">Menunggu</option>
              <option value="DITERIMA">Diterima</option>
              <option value="DITOLAK">Ditolak</option>
              <option value="SELESAI">Selesai</option>
              <option value="DIBATALKAN">Dibatalkan</option>
            </select>
          </div>
          <button type="submit" className="btn-secondary">
            Filter
          </button>
          {search && (
            <Link
              href="/admin/registrations"
              className="btn-secondary"
            >
              Reset
            </Link>
          )}
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Nama</th>
                <th className="table-header">NIK</th>
                <th className="table-header">JK</th>
                <th className="table-header">Layanan</th>
                <th className="table-header">Status</th>
                <th className="table-header">Tanggal Daftar</th>
                <th className="table-header text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="table-cell text-center text-gray-500 py-12">
                    <div className="flex flex-col items-center">
                      <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <p>Tidak ada data pendaftaran</p>
                    </div>
                  </td>
                </tr>
              ) : (
                registrations.map((p: any) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="table-cell font-medium">{p.namaLengkap}</td>
                    <td className="table-cell">{p.nik}</td>
                    <td className="table-cell">
                      {p.jenisKelamin === 'LAKI_LAKI' ? 'L' : 'P'}
                    </td>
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
                    <td className="table-cell text-right">
                      <div className="flex justify-end space-x-2">
                        <Link
                          href={`/admin/registrations/${p.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Detail"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/registrations/${p.id}/edit`}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                      </div>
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

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    MENUNGGU: 'badge-waiting',
    DITERIMA: 'badge-accepted',
    DITOLAK: 'badge-rejected',
    SELESAI: 'badge-completed',
    DIBATALKAN: 'badge-cancelled',
  }

  const labels: Record<string, string> = {
    MENUNGGU: 'Menunggu',
    DITERIMA: 'Diterima',
    DITOLAK: 'Ditolak',
    SELESAI: 'Selesai',
    DIBATALKAN: 'Dibatalkan',
  }

  return (
    <span className={`badge ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {labels[status] || status}
    </span>
  )
}
