import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { PricingSection } from "@/components/pricing-section"
import { BenefitsSection } from "@/components/benefits-section"
import { InfoSection } from "@/components/info-section"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"
import { WelcomeToast } from "@/components/welcome-toast"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <PricingSection />
        <BenefitsSection />
        <InfoSection />
        <CtaSection />
      </main>
      <SiteFooter />
      <WelcomeToast />
    </div>
  )
}
