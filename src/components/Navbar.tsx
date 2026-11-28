import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { NavigateOptions, PageRoute } from '../types/navigation';
import { PrimaryButton, StarCrest } from './Ornaments';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'About', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Process', route: '/process' },
  { label: 'FAQ', route: '/faq' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, options?: NavigateOptions) => {
    setMobileOpen(false);
    onNavigate(route, options);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B0B0C]/92 backdrop-blur-md border-b border-[#C9A45C]/18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex items-center gap-2.5 text-[#F4F1EA] hover:text-[#E2C789] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-sm px-1 py-1 whitespace-nowrap shrink-0"
        >
          <StarCrest className="w-5 h-5 shrink-0" />
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-wide whitespace-nowrap">
            Lucid Elegance
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 text-sm tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-sm ${
                  isActive ? 'text-[#E2C789]' : 'text-[#A8A296] hover:text-[#F4F1EA]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0.5 h-px bg-[#C9A45C] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <PrimaryButton
              onClick={() => handleLinkClick('/contact')}
              className="!py-2 !px-4 !text-xs !min-h-[40px]"
              showArrow={false}
            >
              Book a confidential call
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C9A45C]/30 text-[#F4F1EA] hover:border-[#C9A45C] hover:bg-[#17171B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0E0E10] border-b border-[#C9A45C]/25 px-4 pt-3 pb-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#C9A45C]/10">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/');
                }}
                className={`min-h-[44px] flex items-center justify-between py-3 text-base tracking-wide transition-colors ${
                  currentRoute === '/' ? 'text-[#E2C789]' : 'text-[#F4F1EA]'
                }`}
              >
                <span>Home</span>
                {currentRoute === '/' && <span className="text-xs text-[#C9A45C]">Current</span>}
              </a>
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    className={`min-h-[44px] flex items-center justify-between py-3 text-base tracking-wide transition-colors ${
                      isActive ? 'text-[#E2C789]' : 'text-[#F4F1EA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#C9A45C]">Current</span>}
                  </a>
                );
              })}
            </nav>
            <div className="pt-4">
              <PrimaryButton
                onClick={() => handleLinkClick('/contact')}
                className="w-full justify-center"
              >
                Book a confidential call
              </PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
