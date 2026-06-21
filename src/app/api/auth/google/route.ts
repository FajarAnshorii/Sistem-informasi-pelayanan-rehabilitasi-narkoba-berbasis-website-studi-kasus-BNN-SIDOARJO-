import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const redirectUri = `${appUrl}/api/auth/callback/google`

  // If Google client ID is not configured, redirect to callback with mock mode active
  if (!clientId) {
    console.warn('GOOGLE_CLIENT_ID is missing in .env. Redirecting to Google mock simulator.')
    return NextResponse.redirect(new URL('/api/auth/callback/google?mock=true', request.url))
  }

  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth'
  const options = {
    redirect_uri: redirectUri,
    client_id: clientId,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
  }

  const qs = new URLSearchParams(options)
  return NextResponse.redirect(`${rootUrl}?${qs.toString()}`)
}
