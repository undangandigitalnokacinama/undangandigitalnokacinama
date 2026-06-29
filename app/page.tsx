import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LandingNavbar from './(landing)/_components/LandingNavbar'
import HeroSection from './(landing)/_components/HeroSection'
import SocialProofBar from './(landing)/_components/SocialProofBar'
import FeaturesSection from './(landing)/_components/FeaturesSection'
import ThemePreviewSection from './(landing)/_components/ThemePreviewSection'
import PricingSection from './(landing)/_components/PricingSection'
import CTASection from './(landing)/_components/CTASection'
import LandingFooter from './(landing)/_components/LandingFooter'

export default async function RootPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <main className="overflow-x-hidden">
      <LandingNavbar />
      <HeroSection />
      <SocialProofBar />
      <FeaturesSection />
      <ThemePreviewSection />
      <PricingSection />
      <CTASection />
      <LandingFooter />
    </main>
  )
}
