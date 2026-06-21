'use server'

import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'

export interface RegisterResult {
  success: boolean
  message: string
}

export async function registerAction(formData: any): Promise<RegisterResult> {
  try {
    const { name, email, nik, password } = formData

    // Basic Validation
    if (!name || !email || !nik || !password) {
      return {
        success: false,
        message: 'Semua kolom harus diisi'
      }
    }

    // NIK validation (16 digits)
    if (nik.length !== 16 || !/^\d+$/.test(nik)) {
      return {
        success: false,
        message: 'NIK harus berupa 16 digit angka'
      }
    }

    // Check if email already registered
    const existingEmail = await prisma.user.findUnique({
      where: { email }
    })
    if (existingEmail) {
      return {
        success: false,
        message: 'Email sudah terdaftar'
      }
    }

    // Check if NIK already registered
    const existingNik = await prisma.user.findUnique({
      where: { nik }
    })
    if (existingNik) {
      return {
        success: false,
        message: 'NIK sudah terdaftar oleh pengguna lain'
      }
    }

    // Hash password & create user
    const hashedPassword = await hashPassword(password)
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'USER',
        nik
      }
    })

    return {
      success: true,
      message: 'Pendaftaran akun berhasil! Silakan masuk ke akun Anda.'
    }
  } catch (error) {
    console.error('Registration error:', error)
    return {
      success: false,
      message: 'Terjadi kesalahan sistem. Silakan coba lagi.'
    }
  }
}
