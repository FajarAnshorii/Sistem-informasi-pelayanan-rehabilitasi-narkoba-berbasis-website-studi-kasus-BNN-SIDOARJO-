'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export interface UpdateRegistrationData {
  namaLengkap: string
  nik: string
  jenisKelamin: string
  tanggalLahir: string
  alamat: string
  nomorHp: string
  namaWali: string
  nomorHpWali: string
  keluhanSingkat: string
  jenisLayanan: string
  status: string
  tanggalAsesmen?: string
  jamAsesmen?: string
  lokasiAsesmen?: string
  catatanAdmin?: string
}

export async function updateRegistration(
  id: string,
  data: UpdateRegistrationData
): Promise<{ success: boolean; message: string }> {
  try {
    // Validate required fields
    if (!data.namaLengkap || !data.nik || !data.jenisKelamin || 
        !data.tanggalLahir || !data.alamat || !data.nomorHp || 
        !data.namaWali || !data.nomorHpWali || !data.keluhanSingkat || 
        !data.jenisLayanan || !data.status) {
      return {
        success: false,
        message: 'Semua field harus diisi'
      }
    }

    // Validate NIK length
    if (data.nik.length !== 16) {
      return {
        success: false,
        message: 'NIK harus 16 digit'
      }
    }

    // Check if NIK already exists for another registration
    const existingPendaftar = await prisma.pendaftarRehabilitasi.findFirst({
      where: {
        nik: data.nik,
        NOT: { id },
      }
    })

    if (existingPendaftar) {
      return {
        success: false,
        message: 'NIK sudah terdaftar dalam sistem'
      }
    }

    // Update registration
    await prisma.pendaftarRehabilitasi.update({
      where: { id },
      data: {
        namaLengkap: data.namaLengkap,
        nik: data.nik,
        jenisKelamin: data.jenisKelamin,
        tanggalLahir: new Date(data.tanggalLahir),
        alamat: data.alamat,
        nomorHp: data.nomorHp,
        namaWali: data.namaWali,
        nomorHpWali: data.nomorHpWali,
        keluhanSingkat: data.keluhanSingkat,
        jenisLayanan: data.jenisLayanan,
        status: data.status,
        tanggalAsesmen: data.tanggalAsesmen ? new Date(data.tanggalAsesmen) : null,
        jamAsesmen: data.jamAsesmen || null,
        lokasiAsesmen: data.lokasiAsesmen || null,
        catatanAdmin: data.catatanAdmin || null,
      }
    })

    revalidatePath('/admin/registrations')
    revalidatePath('/admin/registrations/[id]')
    revalidatePath('/admin/dashboard')
    revalidatePath('/admin/report')

    return {
      success: true,
      message: 'Data pendaftaran berhasil diperbarui'
    }
  } catch (error) {
    console.error('Update registration error:', error)
    return {
      success: false,
      message: 'Terjadi kesalahan. Silakan coba lagi.'
    }
  }
}
