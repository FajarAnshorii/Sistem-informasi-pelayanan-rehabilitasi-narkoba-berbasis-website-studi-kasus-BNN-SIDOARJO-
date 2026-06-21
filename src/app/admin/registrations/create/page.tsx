'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createRegistration, type CreateRegistrationData } from './actions'
import Link from 'next/link'

export default function CreateRegistrationPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<CreateRegistrationData>({
    namaLengkap: '',
    nik: '',
    jenisKelamin: 'LAKI_LAKI',
    tanggalLahir: '',
    alamat: '',
    nomorHp: '',
    namaWali: '',
    nomorHpWali: '',
    keluhanSingkat: '',
    jenisLayanan: 'rawat_jalan',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap harus diisi'
    }
    if (!formData.nik.trim()) {
      newErrors.nik = 'NIK harus diisi'
    } else if (formData.nik.length !== 16 || !/^\d+$/.test(formData.nik)) {
      newErrors.nik = 'NIK harus 16 digit angka'
    }
    if (!formData.tanggalLahir) {
      newErrors.tanggalLahir = 'Tanggal lahir harus diisi'
    }
    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat harus diisi'
    }
    if (!formData.nomorHp.trim() || formData.nomorHp.length < 10) {
      newErrors.nomorHp = 'Nomor HP tidak valid'
    }
    if (!formData.namaWali.trim()) {
      newErrors.namaWali = 'Nama wali harus diisi'
    }
    if (!formData.nomorHpWali.trim() || formData.nomorHpWali.length < 10) {
      newErrors.nomorHpWali = 'Nomor HP wali tidak valid'
    }
    if (!formData.keluhanSingkat.trim()) {
      newErrors.keluhanSingkat = 'Keluhan harus diisi'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await createRegistration(formData)
      setResult(response)

      if (response.success) {
        setTimeout(() => {
          router.push('/admin/registrations')
        }, 1500)
      }
    } catch {
      setResult({ success: false, message: 'Terjadi kesalahan. Silakan coba lagi.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link
          href="/admin/registrations"
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tambah Pendaftaran</h1>
          <p className="text-gray-600">Input data pendaftaran manual</p>
        </div>
      </div>

      {/* Result Message */}
      {result && (
        <div className={`mb-6 p-4 rounded-lg ${
          result.success
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <p className="font-medium">{result.message}</p>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Personal Information */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm">
                1
              </span>
              Data Pribadi
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="label-field">Nama Lengkap *</label>
                <input
                  type="text"
                  name="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={handleChange}
                  className={`input-field ${errors.namaLengkap ? 'border-red-500' : ''}`}
                />
                {errors.namaLengkap && <p className="text-red-500 text-sm mt-1">{errors.namaLengkap}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="label-field">NIK *</label>
                <input
                  type="text"
                  name="nik"
                  value={formData.nik}
                  onChange={handleChange}
                  maxLength={16}
                  className={`input-field ${errors.nik ? 'border-red-500' : ''}`}
                />
                {errors.nik && <p className="text-red-500 text-sm mt-1">{errors.nik}</p>}
              </div>

              <div>
                <label className="label-field">Jenis Kelamin *</label>
                <select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} className="input-field">
                  <option value="LAKI_LAKI">Laki-laki</option>
                  <option value="PEREMPUAN">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="label-field">Tanggal Lahir *</label>
                <input
                  type="date"
                  name="tanggalLahir"
                  value={formData.tanggalLahir}
                  onChange={handleChange}
                  className={`input-field ${errors.tanggalLahir ? 'border-red-500' : ''}`}
                />
                {errors.tanggalLahir && <p className="text-red-500 text-sm mt-1">{errors.tanggalLahir}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="label-field">Alamat *</label>
                <textarea
                  name="alamat"
                  value={formData.alamat}
                  onChange={handleChange}
                  rows={3}
                  className={`input-field ${errors.alamat ? 'border-red-500' : ''}`}
                />
                {errors.alamat && <p className="text-red-500 text-sm mt-1">{errors.alamat}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="label-field">Nomor HP *</label>
                <input
                  type="tel"
                  name="nomorHp"
                  value={formData.nomorHp}
                  onChange={handleChange}
                  className={`input-field ${errors.nomorHp ? 'border-red-500' : ''}`}
                />
                {errors.nomorHp && <p className="text-red-500 text-sm mt-1">{errors.nomorHp}</p>}
              </div>
            </div>
          </div>

          {/* Guardian Information */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm">
                2
              </span>
              Data Wali / Keluarga
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="label-field">Nama Wali / Keluarga *</label>
                <input
                  type="text"
                  name="namaWali"
                  value={formData.namaWali}
                  onChange={handleChange}
                  className={`input-field ${errors.namaWali ? 'border-red-500' : ''}`}
                />
                {errors.namaWali && <p className="text-red-500 text-sm mt-1">{errors.namaWali}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="label-field">Nomor HP Wali / Keluarga *</label>
                <input
                  type="tel"
                  name="nomorHpWali"
                  value={formData.nomorHpWali}
                  onChange={handleChange}
                  className={`input-field ${errors.nomorHpWali ? 'border-red-500' : ''}`}
                />
                {errors.nomorHpWali && <p className="text-red-500 text-sm mt-1">{errors.nomorHpWali}</p>}
              </div>
            </div>
          </div>

          {/* Service Information */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm">
                3
              </span>
              Keluhan & Layanan
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="label-field">Keluhan / Deskripsi Singkat *</label>
                <textarea
                  name="keluhanSingkat"
                  value={formData.keluhanSingkat}
                  onChange={handleChange}
                  rows={4}
                  className={`input-field ${errors.keluhanSingkat ? 'border-red-500' : ''}`}
                />
                {errors.keluhanSingkat && <p className="text-red-500 text-sm mt-1">{errors.keluhanSingkat}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="label-field">Jenis Layanan *</label>
                <select name="jenisLayanan" value={formData.jenisLayanan} onChange={handleChange} className="input-field">
                  <option value="rawat_jalan">Rawat Jalan</option>
                  <option value="rawat_inap">Rawat Inap</option>
                  <option value="konseling">Konseling</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="border-t border-gray-200 pt-8 flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary disabled:opacity-50"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan'}
            </button>
            <Link href="/admin/registrations" className="btn-secondary">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
