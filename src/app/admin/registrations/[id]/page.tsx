import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import DeleteButton from '@/components/DeleteButton'

async function getRegistration(id: string) {
  const registration = await prisma.pendaftarRehabilitasi.findUnique({
    where: { id },
  })
  return registration
}

async function deleteRegistration(id: string) {
  'use server'
  await prisma.pendaftarRehabilitasi.delete({
    where: { id },
  })
  revalidatePath('/admin/registrations')
  redirect('/admin/registrations')
}

export default async function RegistrationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const registration = await getRegistration(id)

  if (!registration) {
    notFound()
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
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

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Link
            href="/admin/registrations"
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Detail Pendaftaran</h1>
            <p className="text-gray-600">ID: {registration.id.slice(0, 8)}...</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/admin/registrations/${id}/edit`}
            className="btn-secondary inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Data */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-emerald-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-white">Data Pribadi</h2>
              <StatusBadge status={registration.status} />
            </div>
            <div className="p-6">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nama Lengkap</dt>
                  <dd className="mt-1 text-sm text-gray-900">{registration.namaLengkap}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">NIK</dt>
                  <dd className="mt-1 text-sm text-gray-900 font-mono">{registration.nik}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Jenis Kelamin</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatGender(registration.jenisKelamin)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Tanggal Lahir</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatDate(registration.tanggalLahir)}</dd>
                </div>
                <div className="md:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Alamat</dt>
                  <dd className="mt-1 text-sm text-gray-900">{registration.alamat}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nomor HP</dt>
                  <dd className="mt-1 text-sm text-gray-900">{registration.nomorHp}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Guardian Data */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-blue-600 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Data Wali / Keluarga</h2>
            </div>
            <div className="p-6">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nama Wali</dt>
                  <dd className="mt-1 text-sm text-gray-900">{registration.namaWali}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nomor HP Wali</dt>
                  <dd className="mt-1 text-sm text-gray-900">{registration.nomorHpWali}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Complaint & Service */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-purple-600 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Keluhan & Layanan</h2>
            </div>
            <div className="p-6">
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Keluhan Singkat</dt>
                  <dd className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                    {registration.keluhanSingkat}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Jenis Layanan</dt>
                  <dd className="mt-1">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                      {formatServiceType(registration.jenisLayanan)}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Registration Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-600 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Info Pendaftaran</h2>
            </div>
            <div className="p-6">
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Tanggal Daftar</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatDate(registration.tanggalDaftar)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="mt-1">
                    <StatusBadge status={registration.status} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Assessment Schedule */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-orange-600 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Jadwal Asesmen</h2>
            </div>
            <div className="p-6">
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Tanggal Asesmen</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {registration.tanggalAsesmen
                      ? formatDate(registration.tanggalAsesmen)
                      : '-'}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Jam Asesmen</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {registration.jamAsesmen || '-'}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Lokasi Asesmen</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {registration.lokasiAsesmen || '-'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Admin Notes */}
          {registration.catatanAdmin && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-indigo-600 px-6 py-4">
                <h2 className="text-lg font-semibold text-white">Catatan Admin</h2>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {registration.catatanAdmin}
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden p-4">
            <div className="flex flex-col gap-2">
              <Link
                href={`/admin/registrations/${id}/edit`}
                className="btn-primary text-center"
              >
                Edit Data
              </Link>
              <DeleteButton onDelete={deleteRegistration.bind(null, id)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
