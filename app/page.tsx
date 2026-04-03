import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { TrustSection } from "@/components/landing/trust-section"
import { ServicesSection } from "@/components/landing/services-section"
import { GallerySection } from "@/components/landing/gallery-section"
import { ProcessSection } from "@/components/landing/process-section"
import { OfferSection } from "@/components/landing/offer-section"
import { QuoteForm } from "@/components/landing/quote-form"
import { ServiceAreas } from "@/components/landing/service-areas"
import { FinalCta } from "@/components/landing/final-cta"
import { StickyMobileCta } from "@/components/landing/sticky-mobile-cta"
import { ScrollToTop } from "@/components/landing/scroll-to-top"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <GallerySection />
      <ProcessSection />
      <OfferSection />
      <QuoteForm />
      <ServiceAreas />
      <FinalCta />
      <Footer />
      <StickyMobileCta />
      <ScrollToTop />
    </main>
  )
}
