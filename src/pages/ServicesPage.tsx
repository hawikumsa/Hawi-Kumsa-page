import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SecondaryButton, SectionKicker } from '../components/Ornaments';
import { PricingSection } from '../components/PricingSection';
import { SERVICE_PILLARS } from '../data/content';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

const LENS_TO_IMPROVEMENT: Record<string, string> = {
  '01.': 'Brochures, website & written brand copy',
  '02.': 'Website, enquiry & booking journey',
  '03.': 'Customer service & mystery shopping audit',
};

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <SectionKicker>Our services</SectionKicker>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08]">
              Three lenses. One standard.
            </h1>
            <p className="text-lg text-[#A8A296] leading-relaxed">
              Every audit is independent, confidential and delivered with fixes your team can use
              the very next day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Three Lenses */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="surface-card rounded-sm p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <span className="font-serif text-3xl text-[#C9A45C] tabular-nums block">
                  {pillar.number}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">
                  {pillar.title}
                </h2>
                <p className="text-base text-[#A8A296] leading-relaxed">{pillar.summary}</p>
                <div className="pt-2">
                  <SecondaryButton
                    onClick={() =>
                      onNavigate('/contact', {
                        improvementArea: LENS_TO_IMPROVEMENT[pillar.number],
                      })
                    }
                  >
                    Discuss this lens
                  </SecondaryButton>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#0B0B0C]/80 border border-[#C9A45C]/18 rounded-sm p-6 sm:p-8">
                <p className="text-xs tracking-[0.16em] text-[#C9A45C] font-medium mb-5">
                  Included deliverables
                </p>
                <ul className="space-y-4">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-[#F4F1EA]/90">
                      <Check
                        className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing & Ten-Fix Promise */}
      <PricingSection onNavigate={onNavigate} />
    </div>
  );
}
