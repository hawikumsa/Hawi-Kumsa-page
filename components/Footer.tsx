import Link from "next/link";
import { Logo } from "@/components/Logo";
import { DualClock } from "@/components/DualClock";
import { footerLinks, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer on-dark border-t border-line-soft bg-ink">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center">
              <Logo height={88} />
              <span className="sr-only">Home</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {site.identityLine} Seven-day assessments for single-site businesses in Addis Ababa,
              and advisory for organisations, public-facing initiatives and brand-led programmes.
              London standards, applied locally.
            </p>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Contact</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a className="link-underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  className="link-underline"
                  href={site.whatsapp.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  WhatsApp {site.whatsapp.label}
                </a>
              </li>
              <li className="text-muted">London {site.phoneLondon}</li>
              <li>
                <a
                  className="link-underline"
                  href={site.telegramHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  Telegram {site.telegram}
                </a>
              </li>
              <li>
                <a
                  className="link-underline"
                  href={site.linkedinHref}
                  rel="me noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Desk</h2>
            <p className="text-sm text-muted">{site.deskHours}</p>
            <p className="mt-3 text-sm text-muted">{site.bookingWindow}</p>
            <p className="mt-3 text-sm text-muted">{site.capacityLine}</p>
            <div className="mt-5">
              <DualClock variant="footer" />
            </div>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Documents</h2>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link className="link-underline" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="link-underline" href="/faq">
                  FAQ
                </Link>
              </li>
              <li>
                <Link className="link-underline" href="/library">
                  Library
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line-soft pt-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Addis Ababa, Ethiopia · London standards</p>
        </div>
        <p className="colophon">
          Set in Instrument Serif, Instrument Sans and IBM Plex Mono. Written in
          British English.
        </p>
      </div>
    </footer>
  );
}
