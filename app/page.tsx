import { UrgentBanner } from "@/components/sales/urgent-banner"
import { HeroSection } from "@/components/sales/hero-section"
import { ProblemsSection } from "@/components/sales/problems-section"
import { SolutionSection } from "@/components/sales/solution-section"
import { TestimonialsSection } from "@/components/sales/testimonials-section"
import { OfferSection } from "@/components/sales/offer-section"
import { GuaranteeSection } from "@/components/sales/guarantee-section"
import { FaqSection } from "@/components/sales/faq-section"
import { FooterSection } from "@/components/sales/footer-section"
import { WhatsappButton } from "@/components/sales/whatsapp-button"
import { StickyCta } from "@/components/sales/sticky-cta"

export default function SalesPage() {
  return (
    <main className="min-h-screen">
      <UrgentBanner />
      <HeroSection />
      <ProblemsSection />
      <SolutionSection />
      <TestimonialsSection />
      <OfferSection />
      <GuaranteeSection />
      <FaqSection />
      <FooterSection />
      <WhatsappButton />
      <StickyCta />
    </main>
  )
}
