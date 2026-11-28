import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AuditDossierSpecimen } from '../components/AuditDossierSpecimen';
import {
  DiamondDivider,
  PrimaryButton,
  SecondaryButton,
  SectionKicker,
} from '../components/Ornaments';
import { PricingSection } from '../components/PricingSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ILLUSTRATIVE_FINDINGS, SERVICE_PILLARS } from '../data/content';
import type { NavigateOptions, PageRoute, SectorOption } from '../types/navigation';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

const SECTOR_FILTERS: ('All Sectors' | SectorOption)[] = [
  'All Sectors',
  'Luxury Hotels & Resorts',
  'Fine Dining',
  'Premium Real Estate',
  'Serviced Residences',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedSector, setSelectedSector] = useState<'All Sectors' | SectorOption>('All Sectors');

  const visibleFindings =
    selectedSector === 'All Sectors'
      ? ILLUSTRATIVE_FINDINGS
      : ILLUSTRATIVE_FINDINGS.filter((item) => item.sectorRelevance.includes(selectedSector));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        {/* Subtle radial gold glow in background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.08)_0%,rgba(11,11,12,0)_70%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <SectionKicker>Brand &amp; Experience Auditors · Addis Ababa</SectionKicker>

              <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#F4F1EA]">
                Luxury built in.{' '}
                <span className="block italic text-[#E2C789]">Excellence delivered.</span>
              </h1>

              <p className="text-lg sm:text-xl text-[#F4F1EA]/90 leading-relaxed max-w-2xl font-light">
                Confidential brand and customer-experience audits for Addis Ababa’s hospitality,
                real estate and service businesses.
              </p>

              <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed max-w-xl">
                We help ambitious businesses align their brochures, brand copy, digital journeys
                and service with the quality of their offer — strengthening the details that build
                confidence and win high-value clients.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PrimaryButton onClick={() => onNavigate('/contact')}>
                  Book a confidential call
                </PrimaryButton>
                <SecondaryButton onClick={() => onNavigate('/services')}>
                  Our services
                </SecondaryButton>
              </div>

              {/* Unboxed sector strip */}
              <div className="pt-6 border-t border-[#C9A45C]/15">
                <p className="text-xs tracking-[0.14em] text-[#A8A296] leading-relaxed">
                  <span>Luxury Hotels &amp; Resorts</span>
                  <span aria-hidden="true" className="mx-2.5 text-[#C9A45C]">
                    ·
                  </span>
                  <span>Fine Dining</span>
                  <span aria-hidden="true" className="mx-2.5 text-[#C9A45C]">
                    ·
                  </span>
                  <span>Premium Real Estate</span>
                  <span aria-hidden="true" className="mx-2.5 text-[#C9A45C]">
                    ·
                  </span>
                  <span>Serviced Residences</span>
                </p>
              </div>
            </motion.div>

            {/* Hero Right: Interactive Audit Dossier Specimen */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <AuditDossierSpecimen />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: The details clients remember */}
      <section className="py-20 sm:py-24 border-t border-[#C9A45C]/15 bg-[#0E0E11]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionKicker centered>The details clients remember</SectionKicker>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA] leading-[1.15]">
            A brochure that inspires confidence. An enquiry journey that feels effortless. A
            welcome that reflects your brand.
          </h2>
          <DiamondDivider className="max-w-xs mx-auto py-2" />
          <p className="text-base sm:text-lg text-[#A8A296] leading-relaxed max-w-3xl mx-auto">
            From prospective property buyers to hotel guests and service clients, every interaction
            shapes trust. We reveal opportunities across your written copy, digital journeys and
            customer experience, then hand you practical refinements that make your brand’s promise
            tangible.
          </p>
        </div>
      </section>

      {/* Section: Illustrative findings & fixes */}
      <section className="py-20 sm:py-24 border-t border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <SectionKicker>Illustrative findings &amp; fixes</SectionKicker>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA]">
                What an audit can uncover.
              </h2>
              <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
                Examples of the opportunities we look for and the practical fixes your dossier can
                contain — not client results or performance claims.
              </p>
            </div>

            {/* Interactive Sector Lens Filter */}
            <div
              role="group"
              aria-label="Filter illustrative findings by sector"
              className="flex flex-wrap gap-2"
            >
              {SECTOR_FILTERS.map((sector) => {
                const active = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs tracking-wide rounded-sm border transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      active
                        ? 'bg-[#C9A45C]/15 border-[#C9A45C]/60 text-[#E2C789]'
                        : 'bg-[#121215] border-[#C9A45C]/15 text-[#A8A296] hover:text-[#F4F1EA] hover:border-[#C9A45C]/35'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {visibleFindings.map((finding, idx) => (
              <article
                key={finding.id}
                className="surface-card rounded-sm p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="tracking-[0.16em] text-[#C9A45C] font-medium">
                      {finding.lens}
                    </span>
                    <span className="text-[#A8A296] tabular-nums">0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] text-[#F4F1EA] leading-snug">
                    {finding.observation}
                  </h3>
                </div>

                <div className="pt-5 border-t border-[#C9A45C]/15 space-y-2">
                  <p className="text-xs tracking-[0.14em] text-[#C9A45C] font-medium">The fix</p>
                  <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
                    {finding.fix}
                  </p>
                  <p className="text-xs text-[#A8A296]/80 pt-1">
                    Relevant to: {finding.sectorRelevance.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Three Service Lenses */}
      <section className="py-20 sm:py-24 border-t border-[#C9A45C]/15 bg-[#0E0E11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl space-y-4">
              <SectionKicker>Our services</SectionKicker>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA]">
                Three lenses. One standard.
              </h2>
            </div>
            <SecondaryButton onClick={() => onNavigate('/services')}>
              Explore all deliverables
            </SecondaryButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="surface-card rounded-sm p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="font-serif text-2xl text-[#C9A45C] tabular-nums block">
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C9A45C]/15">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="group inline-flex items-center gap-2 min-h-[40px] text-sm text-[#E2C789] hover:text-[#F4F1EA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-sm"
                  >
                    <span>Discover</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: How we work */}
      <section className="py-20 sm:py-24 border-t border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-4">
              <SectionKicker>How we work</SectionKicker>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA]">
                A 7-Day Precision Audit
              </h2>
              <p className="text-base text-[#A8A296] leading-relaxed">
                We operate quietly behind the scenes — so your daily operations never skip a beat.
              </p>
            </div>
            <SecondaryButton onClick={() => onNavigate('/process')}>
              See the full process
            </SecondaryButton>
          </div>

          <ProcessTimeline interactive />
        </div>
      </section>

      {/* Section: Introductory engagements + Ten-fix promise */}
      <PricingSection onNavigate={onNavigate} />
    </div>
  );
}
