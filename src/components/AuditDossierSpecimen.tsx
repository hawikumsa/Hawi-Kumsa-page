import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ILLUSTRATIVE_FINDINGS } from '../data/content';

export function AuditDossierSpecimen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ILLUSTRATIVE_FINDINGS[activeIndex] ?? ILLUSTRATIVE_FINDINGS[0];

  return (
    <div className="relative bg-[#121215] border border-[#C9A45C]/25 rounded-sm p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
      {/* Subtle architectural corner ticks */}
      <span aria-hidden="true" className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#C9A45C]" />
      <span aria-hidden="true" className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#C9A45C]" />
      <span aria-hidden="true" className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#C9A45C]" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#C9A45C]" />

      {/* Dossier header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C9A45C]/15">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#C9A45C] font-medium">
            Confidential Dossier Specimen
          </p>
          <p className="font-serif text-lg text-[#F4F1EA] mt-0.5">
            Illustrative Before &amp; After Refinement
          </p>
        </div>
        <span className="text-xs text-[#A8A296] tabular-nums">
          Excerpt 0{activeIndex + 1} / 0{ILLUSTRATIVE_FINDINGS.length}
        </span>
      </div>

      {/* Interactive Lens Selector */}
      <div
        role="tablist"
        aria-label="Select audit specimen lens"
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-4 p-1 bg-[#0B0B0C] border border-[#C9A45C]/15 rounded-sm"
      >
        {ILLUSTRATIVE_FINDINGS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          const shortLabels = ['Enquiry', 'Brand Voice', 'Final Step', 'Reputation'];
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[38px] px-2.5 py-1.5 text-xs tracking-wide rounded-sm transition-all duration-150 cursor-pointer whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                isSelected
                  ? 'bg-[#C9A45C]/15 text-[#E2C789] border border-[#C9A45C]/40'
                  : 'text-[#A8A296] hover:text-[#F4F1EA] border border-transparent'
              }`}
            >
              {shortLabels[idx] ?? item.lens}
            </button>
          );
        })}
      </div>

      {/* Animated Specimen Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 space-y-4"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A296]">
            <span className="text-[#C9A45C] font-medium">{current.lens}</span>
            <span aria-hidden="true">·</span>
            <span>{current.sectorRelevance.join(' / ')}</span>
          </div>

          <div className="p-4 bg-[#0B0B0C]/80 border border-white/8 rounded-sm space-y-1.5">
            <p className="text-[11px] tracking-[0.14em] text-[#A8A296]">
              {current.dossierExcerpt.beforeLabel}
            </p>
            <p className="text-sm text-[#A8A296] italic leading-relaxed">
              “{current.dossierExcerpt.beforeText}”
            </p>
          </div>

          <div className="p-4 bg-[#17171B] border border-[#C9A45C]/30 rounded-sm space-y-1.5">
            <p className="text-[11px] tracking-[0.14em] text-[#C9A45C] font-medium">
              {current.dossierExcerpt.afterLabel}
            </p>
            <p className="text-sm text-[#F4F1EA] leading-relaxed">
              “{current.dossierExcerpt.afterText}”
            </p>
          </div>

          <p className="text-xs text-[#A8A296] leading-relaxed pt-1">
            Illustrative example showing the practical copy and journey fixes delivered inside your
            dossier.
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
