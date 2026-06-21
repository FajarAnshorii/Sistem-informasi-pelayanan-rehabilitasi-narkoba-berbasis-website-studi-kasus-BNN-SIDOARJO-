import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import RegistrationForm from './RegistrationForm'

export const dynamic = 'force-dynamic'

export default async function RegistrationPage() {
  const session = await getSession()

  // Redirect to login if user is not authenticated
  if (!session) {
    redirect('/login?callbackUrl=/registration')
  }

  return <RegistrationForm session={session} />
}
