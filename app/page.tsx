import { SiteNavbar } from '@/components/site-navbar'
import { Hero } from '@/components/hero'
import { BentoFeatures } from '@/components/bento-features'
import { HowItWorks } from '@/components/how-it-works'
import { Pricing } from '@/components/pricing'
import { Testimonials } from '@/components/testimonials'
import { CtaFooter } from '@/components/cta-footer'

export default function Page() {
  return (
    <>
      <SiteNavbar />
      <main>
        <Hero />
        <BentoFeatures />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <CtaFooter />
      </main>
    </>
  )
}
