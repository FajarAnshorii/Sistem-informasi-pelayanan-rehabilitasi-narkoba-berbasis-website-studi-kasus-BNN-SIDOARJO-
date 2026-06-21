import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createToken, hashPassword } from '@/lib/auth'

function renderMockUI(error?: string) {
  const html = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Simulasi Google OAuth | BNN Sidoarjo</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        body { font-family: 'Inter', sans-serif; }
      </style>
    </head>
    <body class="bg-gray-50 text-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <div class="flex justify-center">
          <img src="/logo/logo-bnn.png" alt="Logo BNNK Sidoarjo" class="h-16 w-auto rounded-lg bg-white p-1 shadow-sm">
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">Google OAuth Simulator</h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          GOOGLE_CLIENT_ID tidak terkonfigurasi di file .env. Gunakan simulator ini untuk menguji alur login Google.
        </p>
      </div>

      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white py-8 px-4 shadow-md rounded-2xl border border-gray-200 sm:px-10">
          
          <!-- Alert -->
          ${error ? `
          <div class="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            ${error}
          </div>
          ` : `
          <div class="mb-6 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg text-xs leading-relaxed">
            <strong>Mode Simulasi Aktif:</strong> Anda dapat memasukkan email dan nama apa pun untuk meniru pengembalian profil Google OAuth.
          </div>
          `}

          <form action="/api/auth/callback/google" method="POST" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap Google</label>
              <input type="text" id="name" name="name" required placeholder="Contoh: Aditya Pratama" 
                     class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8DF08] focus:border-[#F8DF08] outline-none">
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Alamat Email Google</label>
              <input type="email" id="email" name="email" required placeholder="Contoh: aditya@gmail.com" 
                     class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8DF08] focus:border-[#F8DF08] outline-none">
            </div>

            <div>
              <button type="submit" class="w-full py-3 px-4 bg-[#F8DF08] hover:bg-[#e0c907] text-gray-900 font-bold rounded-lg transition-colors shadow-sm focus:outline-none">
                Simulasikan Login Google
              </button>
            </div>
          </form>

          <div class="mt-6 border-t border-gray-200 pt-6">
            <a href="/login" class="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Kembali ke Login Biasa
            </a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}

async function handleUserLogin(email: string, name: string, appUrl: string) {
  let user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    user = await prisma.user.create({
      data: {
        name,
        email,
        password: await hashPassword('oauth-' + Math.random().toString(36)),
        role: 'USER',
        nik: null,
      },
    })
  }

  const token = await createToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    nik: user.nik,
  })

  // Redirect to registration form if they don't have a NIK set yet, else to berkas
  const redirectUrl = user.nik 
    ? new URL('/berkas', appUrl) 
    : new URL('/registration', appUrl)

  const response = NextResponse.redirect(redirectUrl)
  
  response.cookies.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })

  return response
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const mock = searchParams.get('mock')

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const redirectUri = `${appUrl}/api/auth/callback/google`

  if (mock || !clientId) {
    return renderMockUI()
  }

  if (code) {
    try {
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          code,
          client_id: clientId,
          client_secret: clientSecret || '',
          redirect_uri: redirectUri,
          grant_type: 'authorization_code',
        }),
      })

      const tokenData = await tokenResponse.json()
      if (!tokenData.access_token) {
        console.error('Error exchanging Google OAuth code:', tokenData)
        return renderMockUI('Gagal menukar token dengan Google. Silakan gunakan mode simulasi.')
      }

      const userinfoResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      })

      const profile = await userinfoResponse.json()
      if (!profile.email) {
        return renderMockUI('Gagal mengambil info profil dari Google.')
      }

      return handleUserLogin(profile.email, profile.name || profile.email, appUrl)
    } catch (err: any) {
      console.error('Google OAuth callback error:', err)
      return renderMockUI(`Terjadi kesalahan sistem: ${err.message}`)
    }
  }

  return NextResponse.redirect(new URL('/login', request.url))
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const email = formData.get('email') as string
    const name = formData.get('name') as string
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    if (!email || !name) {
      return renderMockUI('Email dan nama lengkap harus diisi.')
    }

    return handleUserLogin(email, name, appUrl)
  } catch (err: any) {
    return renderMockUI(`Gagal memproses simulasi: ${err.message}`)
  }
}
