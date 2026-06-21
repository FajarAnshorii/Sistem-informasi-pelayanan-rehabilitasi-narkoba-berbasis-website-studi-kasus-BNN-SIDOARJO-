'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getSession, createToken, setSessionCookie } from '@/lib/auth'

export interface RegistrationFormData {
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
}

export interface RegistrationResult {
  success: boolean
  message: string
  id?: string
}

export async function submitRegistration(
  data: RegistrationFormData
): Promise<RegistrationResult> {
  try {
    // 1. Authenticate user
    const session = await getSession()
    if (!session) {
      return {
        success: false,
        message: 'Anda harus masuk (login) terlebih dahulu untuk mengisi formulir.'
      }
    }

    // Validate required fields
    if (!data.namaLengkap || !data.nik || !data.jenisKelamin || 
        !data.tanggalLahir || !data.alamat || !data.nomorHp || 
        !data.namaWali || !data.nomorHpWali || !data.keluhanSingkat || 
        !data.jenisLayanan) {
      return {
        success: false,
        message: 'Semua field harus diisi'
      }
    }

    // Validate NIK length (16 digits for Indonesian KTP)
    if (data.nik.length !== 16 || !/^\d+$/.test(data.nik)) {
      return {
        success: false,
        message: 'NIK harus 16 digit angka'
      }
    }

    // Validate phone number length
    if (data.nomorHp.length < 10 || data.nomorHpWali.length < 10) {
      return {
        success: false,
        message: 'Nomor telepon tidak valid'
      }
    }

    // 2. NIK Mismatch check (if user already has a NIK set on their account)
    if (session.nik && session.nik !== data.nik) {
      return {
        success: false,
        message: 'NIK yang dimasukkan tidak cocok dengan NIK terdaftar di akun Anda.'
      }
    }

    // Check if NIK already exists in registration table
    const existingPendaftar = await prisma.pendaftarRehabilitasi.findUnique({
      where: { nik: data.nik }
    })

    if (existingPendaftar) {
      return {
        success: false,
        message: 'NIK sudah terdaftar dalam sistem pendaftaran'
      }
    }

    // 3. If User NIK is empty, link user profile to this NIK
    const user = await prisma.user.findUnique({
      where: { id: session.userId }
    })

    if (user && !user.nik) {
      // Check if another user profile is already linked to this NIK
      const otherUserWithNik = await prisma.user.findUnique({
        where: { nik: data.nik }
      })

      if (otherUserWithNik) {
        return {
          success: false,
          message: 'NIK ini sudah digunakan oleh akun pengguna lain.'
        }
      }

      // Update User table NIK
      await prisma.user.update({
        where: { id: session.userId },
        data: { nik: data.nik }
      })

      // Regenerate token and refresh session cookie
      const updatedToken = await createToken({
        ...session,
        nik: data.nik
      })
      await setSessionCookie(updatedToken)
      console.log(`Successfully updated profile NIK for User ${session.userId} to ${data.nik}`)
    }

    // Create registration record
    const pendaftar = await prisma.pendaftarRehabilitasi.create({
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
        status: 'MENUNGGU',
        tanggalDaftar: new Date(),
      }
    })

    revalidatePath('/admin/registrations')
    revalidatePath('/berkas')

    return {
      success: true,
      message: 'Pendaftaran berhasil! Data Anda telah terhubung ke akun Anda.',
      id: pendaftar.id
    }
  } catch (error) {
    console.error('Registration error:', error)
    return {
      success: false,
      message: 'Terjadi kesalahan sistem. Silakan coba lagi.'
    }
  }
}

