import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import {
  ClienteleSection,
  IndustriesSection,
  InfrastructureSection,
  ManufacturingSection,
  ProductsSection,
  QualitySection,
  WhySection,
} from '@/components/home/sections'
import { CtaSection } from '@/components/site/cta-section'
import { Stats } from '@/components/site/stats'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Stats />
      <ProductsSection />
      <ManufacturingSection />
      <QualitySection />
      <IndustriesSection />
      <InfrastructureSection />
      <WhySection />
      <ClienteleSection />
      <CtaSection />
    </>
  )
}
