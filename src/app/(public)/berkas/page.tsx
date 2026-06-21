import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function formatServiceType(type: string) {
  const types: Record<string, string> = {
    rawat_inap: 'Rawat Inap',
    rawat_jalan: 'Rawat Jalan',
    konseling: 'Konseling',
  }
  return types[type] || type
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    MENUNGGU: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    DITERIMA: 'bg-green-100 text-green-800 border border-green-200',
    DITOLAK: 'bg-red-100 text-red-800 border border-red-200',
    SELESAI: 'bg-blue-100 text-blue-800 border border-blue-200',
    DIBATALKAN: 'bg-gray-100 text-gray-600 border border-gray-200',
  }

  const labels: Record<string, string> = {
    MENUNGGU: 'Menunggu Verifikasi',
    DITERIMA: 'Diterima / Dijadwalkan',
    DITOLAK: 'Ditolak',
    SELESAI: 'Selesai',
    DIBATALKAN: 'Dibatalkan',
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {labels[status] || status}
    </span>
  )
}

export default async function BerkasPage() {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  const nik = session.nik || ''

  const registrations = await prisma.pendaftarRehabilitasi.findMany({
    where: {
      nik: nik,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return (
    <div className="py-10 md:py-16 min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left md:flex md:items-center md:justify-between border-b border-gray-200 pb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Portal Berkas Saya</h1>
            <p className="mt-2 text-base text-gray-600">
              Lacak dan pantau status permohonan rehabilitasi serta jadwal asesmen Anda secara real-time.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/registration"
              className="inline-flex items-center justify-center btn-primary"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Buat Pendaftaran Baru
            </Link>
          </div>
        </div>

        {/* User Account Info Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#F8DF08]/20 text-[#e0c907] rounded-full flex items-center justify-center font-bold text-xl">
              {session.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{session.name}</h2>
              <p className="text-sm text-gray-500">{session.email}</p>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 rounded-lg border border-gray-150 text-sm">
            <span className="text-gray-500 font-medium block">Nomor Induk Kependudukan (NIK)</span>
            <span className="font-mono text-gray-900 font-semibold">{nik || '-'}</span>
          </div>
        </div>

        {/* Registration Data List */}
        {registrations.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-yellow-50 text-[#e0c907] rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Berkas Pendaftaran</h3>
            <p className="text-gray-600 max-w-md mb-8">
              Tidak ditemukan data pendaftaran rehabilitasi yang terhubung dengan NIK Anda (<span className="font-mono font-semibold">{nik}</span>). Pastikan NIK Anda sudah benar atau daftarkan permohonan baru.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/registration"
                className="btn-primary flex items-center justify-center"
              >
                Ajukan Permohonan Rehabilitasi
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {registrations.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:border-[#F8DF08] transition-all duration-300">
                {/* Card Header */}
                <div className="bg-gray-950 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <span className="w-3 h-3 bg-[#F8DF08] rounded-full animate-pulse"></span>
                    <div>
                      <h3 className="font-bold text-base md:text-lg">
                        Layanan: {formatServiceType(p.jenisLayanan)}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">ID: {p.id}</p>
                    </div>
                  </div>
                  <div>
                    <StatusBadge status={p.status} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Personal Data & Wali */}
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Detail Permohonan</h4>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Nama Pendaftar</dt>
                          <dd className="mt-1 text-sm font-semibold text-gray-900">{p.namaLengkap}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">NIK (KTP)</dt>
                          <dd className="mt-1 text-sm font-mono text-gray-900">{p.nik}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Nomor HP</dt>
                          <dd className="mt-1 text-sm text-gray-900">{p.nomorHp}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Tanggal Daftar</dt>
                          <dd className="mt-1 text-sm text-gray-900">{formatDate(p.tanggalDaftar)}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-medium text-gray-500">Alamat</dt>
                          <dd className="mt-1 text-sm text-gray-900 leading-relaxed">{p.alamat}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Wali / Keluarga Penanggung Jawab</h4>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Nama Wali</dt>
                          <dd className="mt-1 text-sm font-semibold text-gray-900">{p.namaWali}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Hubungan / No. HP Wali</dt>
                          <dd className="mt-1 text-sm text-gray-900">{p.nomorHpWali}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Right Column: Status & Jadwal Asesmen */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-150 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Informasi Asesmen</h4>
                      
                      {p.status === 'MENUNGGU' && (
                        <div className="space-y-3">
                          <div className="w-10 h-10 bg-yellow-100 text-yellow-800 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <p className="text-sm font-medium text-gray-900">Menunggu Verifikasi</p>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            Berkas pendaftaran Anda telah masuk ke sistem kami dan sedang diperiksa oleh petugas BNNK Sidoarjo. Jadwal asesmen akan tampil di sini setelah disetujui.
                          </p>
                        </div>
                      )}

                      {p.status === 'DITOLAK' && (
                        <div className="space-y-3">
                          <div className="w-10 h-10 bg-red-100 text-red-800 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <p className="text-sm font-medium text-red-700">Pendaftaran Ditolak</p>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            Permohonan Anda ditolak. Silakan periksa catatan admin di bawah atau hubungi BNNK Sidoarjo untuk klarifikasi lebih lanjut.
                          </p>
                        </div>
                      )}

                      {p.status === 'DIBATALKAN' && (
                        <div className="space-y-3">
                          <div className="w-10 h-10 bg-gray-100 text-gray-800 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                          </div>
                          <p className="text-sm font-medium text-gray-700">Pendaftaran Dibatalkan</p>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            Pendaftaran ini telah dibatalkan oleh petugas atau atas permintaan pemohon.
                          </p>
                        </div>
                      )}

                      {(p.status === 'DITERIMA' || p.status === 'SELESAI' || p.tanggalAsesmen) && (
                        <div className="space-y-4">
                          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                            <h5 className="text-xs font-bold text-orange-800 uppercase tracking-wide flex items-center mb-3">
                              <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              Jadwal Wajib Hadir
                            </h5>
                            <dl className="space-y-2 text-xs">
                              <div>
                                <dt className="text-gray-500 font-medium">Tanggal</dt>
                                <dd className="font-semibold text-gray-900 mt-0.5">
                                  {p.tanggalAsesmen ? formatDate(p.tanggalAsesmen) : 'Menunggu Jadwal'}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-gray-500 font-medium">Waktu / Jam</dt>
                                <dd className="font-semibold text-gray-900 mt-0.5">
                                  {p.jamAsesmen ? `${p.jamAsesmen} WIB` : 'Menunggu Jadwal'}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-gray-500 font-medium">Lokasi Asesmen</dt>
                                <dd className="font-semibold text-gray-900 mt-0.5">
                                  {p.lokasiAsesmen || 'Menunggu Lokasi'}
                                </dd>
                              </div>
                            </dl>
                          </div>
                          {p.status === 'DITERIMA' && (
                            <p className="text-[11px] text-gray-500 leading-relaxed">
                              * Harap hadir 15 menit sebelum jadwal dengan membawa fotokopi KTP/KK pendaftar dan wali pendamping.
                            </p>
                          )}
                          {p.status === 'SELESAI' && (
                            <p className="text-xs text-blue-700 font-medium bg-blue-50 border border-blue-150 rounded-lg p-2.5 text-center">
                              ✓ Proses asesmen telah selesai dilaksanakan.
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Admin Notes in Sidebar if present */}
                    {p.catatanAdmin && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Catatan Petugas:</span>
                        <div className="bg-white p-3 rounded-lg border border-gray-150 text-xs text-gray-700 whitespace-pre-wrap italic">
                          &quot;{p.catatanAdmin}&quot;
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
