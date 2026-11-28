import { motion } from 'motion/react';
import {
  DiamondDivider,
  PrimaryButton,
  SectionKicker,
  StarCrest,
} from '../components/Ornaments';
import { GUIDING_PRINCIPLES } from '../data/content';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface AboutPageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <SectionKicker>About us</SectionKicker>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08]">
              The outside eye for excellence
            </h1>
            <p className="text-lg text-[#A8A296] leading-relaxed">
              A private brand &amp; experience consultancy based in Addis Ababa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why we exist */}
      <section className="py-16 sm:py-20 bg-[#0E0E11] border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <SectionKicker>Why we exist</SectionKicker>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA] leading-tight">
              Luxury spaces deserve luxury execution.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#A8A296] leading-relaxed">
            <p>
              Addis Ababa’s hospitality, real estate and service businesses invest in exceptional
              spaces and offers. Yet prospective buyers, guests and clients form their impressions
              through the smallest details — the clarity of a brochure, the ease of an enquiry, the
              quality of a welcome.
            </p>
            <p className="text-[#F4F1EA]/90">
              Lucid Elegance was founded to align those details with your ambition. We review your
              business through your customers’ eyes, then give your team practical refinements to
              bring your brand copy, digital journeys and service up to the standard of your offer.
            </p>
          </div>
        </div>
      </section>

      {/* Founder & Lead Auditor */}
      <section className="py-20 sm:py-24 border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Gold-framed bespoke Founder Profile Card */}
            <div className="lg:col-span-5">
              <div className="relative p-3 border border-[#C9A45C]/45 rounded-sm bg-[#121215]">
                <div className="relative aspect-[4/5] bg-[radial-gradient(circle_at_30%_20%,#1E1D1A_0%,#0B0B0C_78%)] border border-[#C9A45C]/25 flex flex-col justify-between p-8 sm:p-10">
                  <div className="flex items-center justify-between text-xs tracking-[0.18em] text-[#C9A45C]">
                    <span>Founder &amp; Lead Auditor</span>
                    <StarCrest className="w-5 h-5" />
                  </div>

                  {/* Architectural Monogram */}
                  <div className="my-auto flex flex-col items-center text-center space-y-5">
                    <div className="w-28 h-28 rounded-full border border-[#C9A45C]/50 flex items-center justify-center bg-[#0B0B0C]/70">
                      <span className="font-serif text-4xl tracking-wider text-[#E2C789] font-normal">
                        HK
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-serif text-3xl text-[#F4F1EA]">Hawi Kumsa</p>
                      <p className="text-xs tracking-[0.14em] text-[#A8A296]">
                        London · Addis Ababa
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#C9A45C]/20 flex items-center justify-between text-xs text-[#A8A296]">
                    <span>MSc Durham University</span>
                    <span className="text-[#C9A45C]">EN · AM</span>
                  </div>
                </div>
              </div>

              {/* 3 Credentials Metrics */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-4 bg-[#121215] border border-[#C9A45C]/18 rounded-sm">
                  <p className="font-serif text-2xl sm:text-3xl text-[#E2C789] tabular-nums">
                    10+
                  </p>
                  <p className="text-xs text-[#A8A296] leading-snug mt-1.5">
                    Years in brand, market research &amp; business development
                  </p>
                </div>
                <div className="p-4 bg-[#121215] border border-[#C9A45C]/18 rounded-sm">
                  <p className="font-serif text-2xl sm:text-3xl text-[#E2C789]">London</p>
                  <p className="text-xs text-[#A8A296] leading-snug mt-1.5">
                    Trained in the UK’s leading research consultancies
                  </p>
                </div>
                <div className="p-4 bg-[#121215] border border-[#C9A45C]/18 rounded-sm">
                  <p className="font-serif text-2xl sm:text-3xl text-[#E2C789]">EN · AM</p>
                  <p className="text-xs text-[#A8A296] leading-snug mt-1.5">
                    Fluent in English and Amharic
                  </p>
                </div>
              </div>
            </div>

            {/* Founder Bio Prose */}
            <div className="lg:col-span-7 space-y-6">
              <SectionKicker>Founder &amp; Lead Auditor</SectionKicker>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA]">
                Hawi Kumsa
              </h2>
              <p className="text-sm tracking-[0.12em] text-[#C9A45C]">
                Brand &amp; marketing consultant · Market research specialist
              </p>

              <DiamondDivider className="py-1" />

              <div className="space-y-5 text-base text-[#A8A296] leading-relaxed">
                <p className="text-[#F4F1EA]/90 text-lg font-light">
                  Hawi brings over a decade of brand, marketing and market research consultancy
                  experience from London to Addis Ababa — and the conviction that great brands are
                  won or lost in the details.
                </p>
                <p>
                  At research consultancies including The Planning Shop, Future Thinking and M3
                  Global Research, Hawi led global qualitative and quantitative studies from
                  proposal to delivery, conducting in-depth interviews on brand awareness and market
                  understanding for international clients. That same discipline — listening closely
                  to how people really experience a brand — is the foundation of every Lucid
                  Elegance audit.
                </p>
                <p>
                  Alongside research, Hawi built a career in marketing and business development:
                  shaping marketing and sales strategy, running brand-visibility initiatives and
                  industry events, producing competitive intelligence, and writing winning
                  proposals. Clients gain a strategist who understands both how a brand is perceived
                  and how it grows.
                </p>
                <p>
                  With an MSc from Durham University, fluency in English and Amharic, and a
                  lifelong passion for travel and other cultures, Hawi sees your business through
                  the eyes of the buyers, guests and clients you most want to reach — and helps
                  your team deliver for them with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What guides us */}
      <section className="py-20 sm:py-24 bg-[#0E0E11] border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 max-w-xl">
            <SectionKicker>What guides us</SectionKicker>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">
              Our consulting standard.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {GUIDING_PRINCIPLES.map((principle, idx) => (
              <div key={principle.title} className="surface-card rounded-sm p-7 space-y-4">
                <span className="font-serif text-xl text-[#C9A45C] tabular-nums block">
                  0{idx + 1}.
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                  {principle.title}
                </h3>
                <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionKicker centered>Confidential consultation</SectionKicker>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F4F1EA]">
            Let’s begin with a conversation
          </h2>
          <p className="text-base sm:text-lg text-[#A8A296] leading-relaxed">
            A brief, confidential 10-minute introductory call to see whether an audit would add real
            value.
          </p>
          <div className="pt-2">
            <PrimaryButton onClick={() => onNavigate('/contact')}>
              Book a confidential call
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
