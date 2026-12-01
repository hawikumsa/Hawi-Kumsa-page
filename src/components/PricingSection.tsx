import { Check, ShieldCheck } from 'lucide-react';
import { ENGAGEMENT_TIERS } from '../data/content';
import type { NavigateOptions, PageRoute } from '../types/navigation';
import { PrimaryButton, SecondaryButton, SectionKicker } from './Ornaments';

interface PricingSectionProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

export function PricingSection({ onNavigate }: PricingSectionProps) {
  return (
    <section className="py-20 sm:py-24 border-t border-[#C9A45C]/15 bg-[#0D0D0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introductory Engagements Header */}
        <div className="max-w-2xl space-y-4">
          <SectionKicker>Introductory engagements</SectionKicker>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA] leading-[1.12]">
            Choose your starting point.
          </h2>
          <p className="text-base text-[#A8A296] leading-relaxed">
            Three pilot options, each tailored after a short introductory call. Your exact
            scope and rate are always confirmed before work begins.
          </p>
        </div>

        {/* 3 Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 mt-12 items-stretch">
          {ENGAGEMENT_TIERS.map((tier) => {
            const isRecommended = Boolean(tier.recommended);
            return (
              <div
                key={tier.number}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-sm transition-all duration-200 ${
                  isRecommended
                    ? 'bg-[#151519] border border-[#C9A45C]/50 shadow-[0_20px_50px_-24px_rgba(201,164,92,0.22)]'
                    : 'bg-[#111114] border border-[#C9A45C]/18 hover:border-[#C9A45C]/38'
                }`}
              >
                {isRecommended && (
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C9A45C]/40 via-[#E2C789] to-[#C9A45C]/40"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-lg text-[#C9A45C] tabular-nums">
                      {tier.number}
                    </span>
                    {isRecommended && (
                      <span className="text-xs tracking-[0.16em] text-[#E2C789] font-medium">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA] mt-3">
                    {tier.name}
                  </h3>

                  <div className="mt-5 pb-5 border-b border-[#C9A45C]/15">
                    <p className="text-xs text-[#A8A296] tracking-wide">{tier.rateLabel}</p>
                    <p className="font-serif text-3xl sm:text-4xl text-[#E2C789] mt-1 tabular-nums">
                      {tier.rateValue}
                    </p>
                  </div>

                  <p className="text-sm text-[#A8A296] leading-relaxed mt-5">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#F4F1EA]/90">
                        <Check
                          className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/6">
                  {isRecommended ? (
                    <PrimaryButton
                      onClick={() =>
                        onNavigate('/contact', {
                          improvementArea: tier.defaultImprovement,
                          tierInterest: tier.name,
                        })
                      }
                      className="w-full"
                    >
                      Book a 10-min intro call
                    </PrimaryButton>
                  ) : (
                    <SecondaryButton
                      onClick={() =>
                        onNavigate('/contact', {
                          improvementArea: tier.defaultImprovement,
                          tierInterest: tier.name,
                        })
                      }
                      className="w-full"
                    >
                      Book a 10-min intro call
                    </SecondaryButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ten-Fix Promise */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-center gap-3 sm:gap-4 bg-[#121215] border border-[#C9A45C]/25 rounded-sm px-6 py-5 text-center sm:text-left">
          <div className="flex items-center justify-center gap-2.5 shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#C9A45C] shrink-0" aria-hidden="true" />
            <h3 className="font-serif text-xl text-[#F4F1EA]">Our ten-fix promise</h3>
          </div>
          <span aria-hidden="true" className="hidden sm:block h-6 w-px bg-[#C9A45C]/25" />
          <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
            If your dossier doesn’t surface at least{' '}
            <span className="text-[#F4F1EA] font-medium tabular-nums">10</span> actionable fixes,
            you don’t pay.
          </p>
        </div>

        {/* Capacity Note */}
        <p className="mt-6 text-center text-sm text-[#C9A45C] tracking-wide">
          Only <span className="tabular-nums font-medium">3</span> audit slots are available each
          month.
        </p>
      </div>
    </section>
  );
}
