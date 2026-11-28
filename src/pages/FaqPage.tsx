import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PrimaryButton, SectionKicker } from '../components/Ornaments';
import { FAQ_ITEMS } from '../data/content';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface FaqPageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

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
            <SectionKicker>Questions</SectionKicker>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08]">
              Frequently asked
            </h1>
            <p className="text-lg text-[#A8A296] leading-relaxed">
              Know what you are asking for.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <div
                key={item.id}
                className={`rounded-sm border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#151519] border-[#C9A45C]/45'
                    : 'bg-[#111114] border-[#C9A45C]/18 hover:border-[#C9A45C]/35'
                }`}
              >
                <h2>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[64px] px-6 sm:px-8 py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-sm"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-lg text-[#C9A45C] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-[#F4F1EA]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9A45C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h2>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-7 pt-1 pl-6 sm:pl-16 text-sm sm:text-base text-[#A8A296] leading-relaxed border-t border-[#C9A45C]/10">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Bottom Consultation Prompt */}
          <div className="mt-14 pt-12 border-t border-[#C9A45C]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                Have a specific question about your property or venue?
              </h3>
              <p className="text-sm text-[#A8A296]">
                A brief, confidential 10-minute introductory conversation is always our first step.
              </p>
            </div>
            <PrimaryButton onClick={() => onNavigate('/contact')}>
              Book a confidential call
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
