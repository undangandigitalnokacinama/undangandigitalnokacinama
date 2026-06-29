import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LandingNavbar from './(landing)/_components/LandingNavbar'

export default async function RootPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <main className="overflow-x-hidden">
      <LandingNavbar />
    </main>
  )
}
