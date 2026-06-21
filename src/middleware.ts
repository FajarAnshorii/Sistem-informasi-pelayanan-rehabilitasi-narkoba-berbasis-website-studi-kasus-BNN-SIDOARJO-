import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const secretKey = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-key-for-development'
)

const adminPaths = ['/admin']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the path is an admin path
  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path))

  if (isAdminPath) {
    // Get the auth token from cookies
    const token = request.cookies.get('auth-token')?.value

    if (!token) {
      // Redirect to login if no token
      return NextResponse.redirect(new URL('/login', request.url))
    }

    try {
      // Verify the token
      const { payload } = await jwtVerify(token, secretKey)
      
      // Token is valid, check if role is ADMIN
      if (payload && payload.role === 'ADMIN') {
        return NextResponse.next()
      }
      
      // Not an admin, redirect to homepage
      return NextResponse.redirect(new URL('/', request.url))
    } catch {
      // Token is invalid, redirect to login
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // Allow non-admin paths
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
