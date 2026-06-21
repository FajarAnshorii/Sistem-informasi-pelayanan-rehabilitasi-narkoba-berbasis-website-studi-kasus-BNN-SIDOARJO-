'use client'

import { useState } from 'react'
import { submitRegistration, type RegistrationFormData } from './actions'
import Link from 'next/link'

interface JWTPayload {
  userId: string
  email: string
  name: string
  role: string
  nik?: string | null
}

interface RegistrationFormProps {
  session: JWTPayload
}

export default function RegistrationForm({ session }: RegistrationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{
    success: boolean
    message: string
  } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<RegistrationFormData>({
    namaLengkap: session.name || '',
    nik: session.nik || '',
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
    // Clear error when user starts typing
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

    if (!formData.nomorHp.trim()) {
      newErrors.nomorHp = 'Nomor HP harus diisi'
    } else if (formData.nomorHp.length < 10) {
      newErrors.nomorHp = 'Nomor HP tidak valid'
    }

    if (!formData.namaWali.trim()) {
      newErrors.namaWali = 'Nama wali harus diisi'
    }

    if (!formData.nomorHpWali.trim()) {
      newErrors.nomorHpWali = 'Nomor HP wali harus diisi'
    } else if (formData.nomorHpWali.length < 10) {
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

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await submitRegistration(formData)
      setResult(response)

      if (response.success) {
        // Reset form except NIK (if locked) or fully reset depending on status
        setFormData({
          namaLengkap: session.name || '',
          nik: response.success && session.nik ? session.nik : (formData.nik),
          jenisKelamin: 'LAKI_LAKI',
          tanggalLahir: '',
          alamat: '',
          nomorHp: '',
          namaWali: '',
          nomorHpWali: '',
          keluhanSingkat: '',
          jenisLayanan: 'rawat_jalan',
        })

        // Redirect to /berkas page after 2 seconds to see the submitted file
        setTimeout(() => {
          window.location.href = '/berkas'
        }, 2000)
      }
    } catch {
      setResult({
        success: false,
        message: 'Terjadi kesalahan. Silakan coba lagi.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Pendaftaran Online</h1>
          <p className="text-gray-600">
            Isi formulir di bawah ini untuk mendaftar layanan rehabilitasi BNN Sidoarjo
          </p>
        </div>

        {/* Success/Error Message */}
        {result && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              result.success
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            <div className="flex items-center">
              {result.success ? (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <p className="font-medium">{result.message}</p>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 space-y-8">
            {/* Personal Information */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 font-bold rounded-lg flex items-center justify-center mr-3 text-sm">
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
                    placeholder="Masukkan nama lengkap"
                  />
                  {errors.namaLengkap && (
                    <p className="text-red-500 text-sm mt-1">{errors.namaLengkap}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="label-field">NIK (Nomor Induk Kependudukan) *</label>
                  <input
                    type="text"
                    name="nik"
                    value={formData.nik}
                    onChange={handleChange}
                    maxLength={16}
                    disabled={!!session.nik}
                    className={`input-field ${errors.nik ? 'border-red-500' : ''} ${
                      session.nik ? 'bg-gray-100 cursor-not-allowed text-gray-500 font-mono' : ''
                    }`}
                    placeholder="16 digit NIK"
                  />
                  {session.nik && (
                    <p className="text-xs text-gray-500 mt-1">
                      NIK Anda telah diverifikasi pada akun ini dan tidak dapat diubah.
                    </p>
                  )}
                  {errors.nik && (
                    <p className="text-red-500 text-sm mt-1">{errors.nik}</p>
                  )}
                </div>

                <div>
                  <label className="label-field">Jenis Kelamin *</label>
                  <select
                    name="jenisKelamin"
                    value={formData.jenisKelamin}
                    onChange={handleChange}
                    className="input-field"
                  >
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
                  {errors.tanggalLahir && (
                    <p className="text-red-500 text-sm mt-1">{errors.tanggalLahir}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="label-field">Alamat Lengkap *</label>
                  <textarea
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleChange}
                    rows={3}
                    className={`input-field ${errors.alamat ? 'border-red-500' : ''}`}
                    placeholder="Masukkan alamat lengkap"
                  />
                  {errors.alamat && (
                    <p className="text-red-500 text-sm mt-1">{errors.alamat}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="label-field">Nomor HP *</label>
                  <input
                    type="tel"
                    name="nomorHp"
                    value={formData.nomorHp}
                    onChange={handleChange}
                    className={`input-field ${errors.nomorHp ? 'border-red-500' : ''}`}
                    placeholder="08xxxxxxxxxx"
                  />
                  {errors.nomorHp && (
                    <p className="text-red-500 text-sm mt-1">{errors.nomorHp}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Guardian Information */}
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 font-bold rounded-lg flex items-center justify-center mr-3 text-sm">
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
                    placeholder="Masukkan nama wali atau keluarga"
                  />
                  {errors.namaWali && (
                    <p className="text-red-500 text-sm mt-1">{errors.namaWali}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="label-field">Nomor HP Wali / Keluarga *</label>
                  <input
                    type="tel"
                    name="nomorHpWali"
                    value={formData.nomorHpWali}
                    onChange={handleChange}
                    className={`input-field ${errors.nomorHpWali ? 'border-red-500' : ''}`}
                    placeholder="08xxxxxxxxxx"
                  />
                  {errors.nomorHpWali && (
                    <p className="text-red-500 text-sm mt-1">{errors.nomorHpWali}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Service Information */}
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 font-bold rounded-lg flex items-center justify-center mr-3 text-sm">
                  3
                </span>
                Keluhan & Layanan
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="label-field">Keluhan / Deskripsi Singkat *</label>
                  <textarea
                    name="keluhanSingkat"
                    value={formData.keluhanSingkat}
                    onChange={handleChange}
                    rows={4}
                    className={`input-field ${errors.keluhanSingkat ? 'border-red-500' : ''}`}
                    placeholder="Jelaskan secara singkat keluhan atau masalah yang dialami"
                  />
                  {errors.keluhanSingkat && (
                    <p className="text-red-500 text-sm mt-1">{errors.keluhanSingkat}</p>
                  )}
                </div>

                <div>
                  <label className="label-field">Jenis Layanan yang Diminta *</label>
                  <select
                    name="jenisLayanan"
                    value={formData.jenisLayanan}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="rawat_jalan">Rawat Jalan</option>
                    <option value="rawat_inap">Rawat Inap</option>
                    <option value="konseling">Konseling</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="border-t border-gray-200 pt-8">
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600">
                  <strong>Catatan:</strong> Data yang Anda berikan akan disimpan dan diproses 
                  oleh tim BNN Sidoarjo. Pastikan semua data yang diisi adalah benar.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Mengirim...
                    </span>
                  ) : (
                    'Daftar Sekarang'
                  )}
                </button>
                <Link
                  href="/"
                  className="flex-1 btn-secondary text-center flex items-center justify-center"
                >
                  Batal
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
