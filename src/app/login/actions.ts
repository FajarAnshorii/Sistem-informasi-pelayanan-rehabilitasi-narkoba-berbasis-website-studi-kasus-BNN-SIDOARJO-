'use server'

import { login, setSessionCookie, clearSessionCookie } from '@/lib/auth'
import { redirect } from 'next/navigation'

export async function logoutAction() {
  await clearSessionCookie()
  redirect('/')
}

export interface LoginResult {
  success: boolean
  error?: string
}

export async function loginAction(
  email: string,
  password: string
): Promise<LoginResult> {
  if (!email || !password) {
    return {
      success: false,
      error: 'Email dan password harus diisi'
    }
  }

  const result = await login(email, password)

  if (!result.success) {
    return {
      success: false,
      error: result.error
    }
  }

  // Set session cookie
  await setSessionCookie(result.token)

  // Redirect based on role
  if ('role' in result && result.role === 'ADMIN') {
    redirect('/admin/dashboard')
  } else {
    redirect('/berkas')
  }
}
