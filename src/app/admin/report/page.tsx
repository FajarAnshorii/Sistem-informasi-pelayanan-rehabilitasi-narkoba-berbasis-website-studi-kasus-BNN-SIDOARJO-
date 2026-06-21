import { prisma } from '@/lib/prisma'
import PrintButton from '@/components/PrintButton'

async function getReportData(status?: string, startDate?: string, endDate?: string) {
  const where: Record<string, unknown> = {}

  if (status && status !== 'all') {
    where.status = status
  }

  if (startDate || endDate) {
    where.tanggalDaftar = {}
    if (startDate) {
      (where.tanggalDaftar as Record<string, unknown>).gte = new Date(startDate)
    }
    if (endDate) {
      const end = new Date(endDate)
      end.setHours(23, 59, 59, 999)
      ;(where.tanggalDaftar as Record<string, unknown>).lte = end
    }
  }

  return prisma.pendaftarRehabilitasi.findMany({
    where,
    orderBy: { tanggalDaftar: 'desc' },
  })
}

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; startDate?: string; endDate?: string }>
}) {
  const params = await searchParams
  const status = params.status
  const startDate = params.startDate
  const endDate = params.endDate

  const registrations = await getReportData(status, startDate, endDate)

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatServiceType = (type: string) => {
    const types: Record<string, string> = {
      rawat_inap: 'Rawat Inap',
      rawat_jalan: 'Rawat Jalan',
      konseling: 'Konseling',
    }
    return types[type] || type
  }

  const formatGender = (gender: string) => {
    return gender === 'LAKI_LAKI' ? 'Laki-laki' : 'Perempuan'
  }

  const StatusBadge = ({ status }: { status: string }) => {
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

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 no-print">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan Pendaftaran</h1>
          <p className="text-gray-600">Cetak dan export data pendaftaran</p>
        </div>
        <PrintButton />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 no-print">
        <form method="get" className="flex flex-wrap gap-4">
          <div>
            <label className="label-field">Status</label>
            <select name="status" defaultValue={status || 'all'} className="input-field">
              <option value="all">Semua Status</option>
              <option value="MENUNGGU">Menunggu</option>
              <option value="DITERIMA">Diterima</option>
              <option value="DITOLAK">Ditolak</option>
              <option value="SELESAI">Selesai</option>
            </select>
          </div>
          <div>
            <label className="label-field">Tanggal Mulai</label>
            <input type="date" name="startDate" defaultValue={startDate} className="input-field" />
          </div>
          <div>
            <label className="label-field">Tanggal Akhir</label>
            <input type="date" name="endDate" defaultValue={endDate} className="input-field" />
          </div>
          <div className="flex items-end gap-2">
            <button type="submit" className="btn-primary">Filter</button>
            {(status || startDate || endDate) && (
              <a href="/admin/report" className="btn-secondary">Reset</a>
            )}
          </div>
        </form>
      </div>

      {/* Print Header */}
      <div className="hidden print:block mb-6">
        <div className="text-center mb-4">
          <h1 className="text-xl font-bold">LAPORAN DATA PENDAFTARAN REHABILITASI</h1>
          <h2 className="text-lg">BNN KABUPATEN SIDOARJO</h2>
          <p className="text-sm text-gray-600">
            {(status && status !== 'all' ? `Status: ${status === 'MENUNGGU' ? 'Menunggu' : status === 'DITERIMA' ? 'Diterima' : status === 'DITOLAK' ? 'Ditolak' : 'Selesai'}` : 'Semua Status')}
            {startDate && ` | Dari: ${startDate}`}
            {endDate && ` - ${endDate}`}
          </p>
          <p className="text-sm text-gray-600">Dicetak pada: {new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6 no-print">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Ringkasan</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">{registrations.length}</p>
              <p className="text-sm text-gray-600">Total Data</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">
                {registrations.filter(r => r.status === 'MENUNGGU').length}
              </p>
              <p className="text-sm text-gray-600">Menunggu</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">
                {registrations.filter(r => r.status === 'DITERIMA').length}
              </p>
              <p className="text-sm text-gray-600">Diterima</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">
                {registrations.filter(r => r.status === 'DITOLAK').length}
              </p>
              <p className="text-sm text-gray-600">Ditolak</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">
                {registrations.filter(r => r.status === 'SELESAI').length}
              </p>
              <p className="text-sm text-gray-600">Selesai</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">No</th>
                <th className="table-header">Nama</th>
                <th className="table-header">NIK</th>
                <th className="table-header">JK</th>
                <th className="table-header">Layanan</th>
                <th className="table-header">Status</th>
                <th className="table-header">Tgl Daftar</th>
                <th className="table-header">Tgl Asesmen</th>
                <th className="table-header">Lokasi Asesmen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={9} className="table-cell text-center text-gray-500 py-12">
                    Tidak ada data yang sesuai filter
                  </td>
                </tr>
              ) : (
                registrations.map((p, index) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="table-cell">{index + 1}</td>
                    <td className="table-cell font-medium">{p.namaLengkap}</td>
                    <td className="table-cell font-mono text-xs">{p.nik}</td>
                    <td className="table-cell">{formatGender(p.jenisKelamin)}</td>
                    <td className="table-cell">{formatServiceType(p.jenisLayanan)}</td>
                    <td className="table-cell"><StatusBadge status={p.status} /></td>
                    <td className="table-cell">{formatDate(p.tanggalDaftar)}</td>
                    <td className="table-cell">
                      {p.tanggalAsesmen ? (
                        <>
                          {formatDate(p.tanggalAsesmen)}
                          {p.jamAsesmen && <span className="text-gray-500 ml-1">({p.jamAsesmen})</span>}
                        </>
                      ) : '-'}
                    </td>
                    <td className="table-cell">{p.lokasiAsesmen || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Print Footer */}
      <div className="hidden print:block mt-8 pt-8 border-t border-gray-300">
        <div className="flex justify-between">
          <div className="text-center">
            <p className="mb-16">Pengelola Sistem</p>
            <p className="border-t border-gray-400 pt-2 w-48">( _____________________ )</p>
          </div>
          <div className="text-center">
            <p>Sidoarjo, {new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
            <p className="mb-16">Mengetahui</p>
            <p className="border-t border-gray-400 pt-2 w-48">( _____________________ )</p>
            <p className="mt-2">Kepala BNN Sidoarjo</p>
          </div>
        </div>
      </div>
    </div>
  )
}
