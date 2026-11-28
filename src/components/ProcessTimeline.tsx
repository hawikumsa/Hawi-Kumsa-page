import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/content';

export function ProcessTimeline({ interactive = true }: { interactive?: boolean }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const current = PROCESS_STEPS[selectedStep] ?? PROCESS_STEPS[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PROCESS_STEPS.map((step, index) => {
          const isSelected = interactive && index === selectedStep;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => interactive && setSelectedStep(index)}
              className={`text-left p-6 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                isSelected
                  ? 'bg-[#17171B] border-[#C9A45C]/60 -translate-y-0.5'
                  : 'bg-[#111114] border-[#C9A45C]/18 hover:border-[#C9A45C]/40 hover:-translate-y-0.5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs tracking-[0.16em]">
                  <span className="text-[#C9A45C] font-medium tabular-nums">{step.days}</span>
                  <span className="font-serif text-base text-[#A8A296] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#F4F1EA] mt-4">{step.title}</h3>
                <p className="text-sm text-[#A8A296] leading-relaxed mt-2.5">{step.description}</p>
              </div>
              {interactive && (
                <span
                  className={`mt-5 text-xs tracking-wide transition-colors ${
                    isSelected ? 'text-[#E2C789]' : 'text-[#A8A296]'
                  }`}
                >
                  {isSelected ? 'Viewing stage detail' : 'Inspect stage'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {interactive && (
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#121215] border border-[#C9A45C]/25 rounded-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-[#C9A45C]">
                <span className="tabular-nums">Phase {current.number}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{current.days}</span>
              </div>
              <h4 className="font-serif text-2xl text-[#F4F1EA]">{current.title}</h4>
              <p className="text-sm sm:text-base text-[#A8A296] leading-relaxed">
                {current.deliverableDetail}
              </p>
            </div>
            <div className="shrink-0 text-xs text-[#A8A296] border-t md:border-t-0 md:border-l border-[#C9A45C]/20 pt-4 md:pt-0 md:pl-6">
              <p className="text-[#C9A45C] tracking-[0.14em]">Operational Footprint</p>
              <p className="text-[#F4F1EA] mt-1">Zero disruption to daily service</p>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
