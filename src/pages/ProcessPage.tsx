import { motion } from 'motion/react';
import { AuditDossierSpecimen } from '../components/AuditDossierSpecimen';
import { PrimaryButton, SectionKicker } from '../components/Ornaments';
import { ProcessTimeline } from '../components/ProcessTimeline';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface ProcessPageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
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
            <SectionKicker>How we work</SectionKicker>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08]">
              A 7-Day Precision Audit
            </h1>
            <p className="text-lg text-[#A8A296] leading-relaxed">
              We operate quietly behind the scenes — so your daily operations never skip a beat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive 7-Day Sequence */}
      <section className="py-16 sm:py-24 bg-[#0E0E11] border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProcessTimeline interactive />
        </div>
      </section>

      {/* What you receive */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionKicker>What you receive</SectionKicker>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA]">
              Your private Audit Dossier
            </h2>
            <p className="text-base sm:text-lg text-[#A8A296] leading-relaxed">
              Rewritten copy, technical fixes and staff scripts — walked through with you
              personally, with clear next steps for your team.
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-[#F4F1EA]/90 pt-2">
              <li className="flex items-start gap-3">
                <span className="text-[#C9A45C] font-serif text-lg tabular-nums">01.</span>
                <span>Documented evidence of friction points across digital and physical touchpoints</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C9A45C] font-serif text-lg tabular-nums">02.</span>
                <span>Ready-to-publish copy refinements for brochures, listings, menus, and web</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C9A45C] font-serif text-lg tabular-nums">03.</span>
                <span>Practical front-of-house welcome, consultation, and follow-up scripts</span>
              </li>
            </ul>
            <div className="pt-3">
              <PrimaryButton onClick={() => onNavigate('/contact')}>
                Book a confidential call
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AuditDossierSpecimen />
          </div>
        </div>
      </section>
    </div>
  );
}
