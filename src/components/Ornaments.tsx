import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export function StarCrest({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        stroke="#C9A45C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.5" fill="#C9A45C" />
    </svg>
  );
}

export function DiamondDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A45C]/30 to-[#C9A45C]/50" />
      <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3 shrink-0">
        <path
          d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z"
          stroke="#C9A45C"
          strokeWidth="1.2"
        />
        <circle cx="8" cy="8" r="1.25" fill="#C9A45C" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A45C]/30 to-[#C9A45C]/50" />
    </div>
  );
}

export function SectionKicker({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 text-xs tracking-[0.18em] text-[#C9A45C] font-medium ${
        centered ? 'justify-center' : ''
      }`}
    >
      <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 shrink-0" aria-hidden="true">
        <path d="M6 0.8L11.2 6L6 11.2L0.8 6L6 0.8Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span>{children}</span>
    </div>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  showArrow = true,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  showArrow?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 bg-[#C9A45C] text-[#0B0B0C] font-medium text-sm tracking-wide rounded-sm border border-[#E2C789]/50 shadow-[0_1px_0_rgba(255,255,255,0.18)_inset] hover:bg-[#D8B671] hover:border-[#F0DEB0] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-10px_rgba(201,164,92,0.45)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C789] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 bg-transparent text-[#F4F1EA] font-normal text-sm tracking-wide rounded-sm border border-[#C9A45C]/35 hover:border-[#C9A45C] hover:bg-[#C9A45C]/8 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        className="w-4 h-4 text-[#C9A45C] transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}
