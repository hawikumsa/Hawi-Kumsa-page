import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CalEmbed } from "@/components/enquire/CalEmbed";
import { EnquiryForm } from "@/components/enquire/EnquiryForm";
import { enquireCopy } from "@/content/copy/enquire";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Send an enquiry or book a private 15-minute briefing with Hawi Kumsa. Monday to Friday, 09:00 to 17:00 East Africa Time.",
};

export default function EnquirePage() {
  const calUrl = process.env.NEXT_PUBLIC_CAL_EVENT_URL;

  return (
    <>
      <PageHero
        eyebrow={enquireCopy.eyebrow}
        title={enquireCopy.heading}
        standfirst={enquireCopy.standfirst}
        mark="Enquire · 05"
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="heading">{enquireCopy.formHeading}</h2>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-6">
              <p className="eyebrow">{enquireCopy.bookingHeading}</p>
              <h2 className="mt-3 font-serif text-3xl">
                A private 15-minute briefing.
              </h2>
              <CalEmbed eventUrl={calUrl} />
            </div>

            <div className="card mt-5 p-6">
              <p className="eyebrow">{enquireCopy.whatsappHeading}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {enquireCopy.whatsappBody}
              </p>
              <a
                href={site.whatsapp.href}
                className="btn btn-ghost mt-5"
                rel="noreferrer"
                target="_blank"
              >
                {enquireCopy.whatsappCta}
              </a>
            </div>

            <div className="card mt-5 p-6">
              <p className="eyebrow">{enquireCopy.emailHeading}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {enquireCopy.emailBody}
              </p>
              <a href={`mailto:${site.email}`} className="link-arrow mt-4 inline-flex">
                {site.email}
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              {enquireCopy.privacyNote}{" "}
              <Link href="/privacy" className="underline">
                Privacy notice
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
