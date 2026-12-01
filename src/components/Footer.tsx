import { Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND_CONTACT } from '../data/content';
import type { NavigateOptions, PageRoute } from '../types/navigation';
import { DiamondDivider, StarCrest } from './Ornaments';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

const EXPLORE_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Process', route: '/process' },
  { label: 'FAQ', route: '/faq' },
  { label: 'Contact', route: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#080809] border-t border-[#C9A45C]/18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#F4F1EA] hover:text-[#E2C789] transition-colors"
            >
              <StarCrest className="w-5 h-5" />
              <span className="font-serif text-2xl font-medium tracking-wide">
                Lucid Elegance
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#A8A296] max-w-sm">
              Addis-based bilingual (English &amp; Amharic) brand and guest-experience auditors for
              hospitality, property, and service businesses.
            </p>
            <p className="text-xs tracking-[0.14em] text-[#C9A45C]">
              Brand &amp; Experience Auditors · Addis Ababa
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.18em] text-[#C9A45C] font-medium">
              Explore
            </h2>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="inline-flex items-center text-sm text-[#A8A296] hover:text-[#F4F1EA] transition-colors duration-150 py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Private Enquiries */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.18em] text-[#C9A45C] font-medium">
              Private enquiries
            </h2>
            <ul className="space-y-3 text-sm text-[#A8A296]">
              <li>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#F4F1EA] transition-colors duration-150"
                >
                  <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F4F1EA] transition-colors duration-150 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.phone}</span>
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href={BRAND_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-wide text-[#C9A45C] hover:text-[#E2C789] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRAND_CONTACT.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-wide text-[#C9A45C] hover:text-[#E2C789] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Telegram ({BRAND_CONTACT.telegramHandle})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <DiamondDivider className="my-10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8A296]">
          <p>© 2026 Lucid Elegance | Addis Ababa, Ethiopia. All rights reserved.</p>
          <p className="tracking-[0.16em] text-[#C9A45C]">Discreet. Precise. Independent.</p>
        </div>
      </div>
    </footer>
  );
}
