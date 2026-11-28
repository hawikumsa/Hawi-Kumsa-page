import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PrimaryButton, SectionKicker } from '../components/Ornaments';
import { BRAND_CONTACT, IMPROVEMENT_OPTIONS, SECTORS } from '../data/content';
import type { NavigateOptions, SectorOption } from '../types/navigation';

interface ContactPageProps {
  initialOptions?: NavigateOptions;
}

interface FormState {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  sector: SectorOption | '';
  improvementArea: string;
  message: string;
  website: string; // Honeypot field
}

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ initialOptions }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    sector: initialOptions?.sector ?? '',
    improvementArea: initialOptions?.improvementArea ?? IMPROVEMENT_OPTIONS[0],
    message: initialOptions?.tierInterest
      ? `Interested in discussing: ${initialOptions.tierInterest}`
      : '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (initialOptions?.improvementArea || initialOptions?.tierInterest || initialOptions?.sector) {
      setForm((prev) => ({
        ...prev,
        sector: initialOptions.sector ?? prev.sector,
        improvementArea: initialOptions.improvementArea ?? prev.improvementArea,
        message:
          initialOptions.tierInterest && !prev.message
            ? `Interested in discussing: ${initialOptions.tierInterest}`
            : prev.message,
      }));
    }
  }, [initialOptions]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (form.organisation.trim().length < 2) {
      errors.organisation = 'Please enter your business or organisation.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/[^\d+]/g, '').length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!form.sector) {
      errors.sector = 'Please choose your sector.';
    }
    if (!form.improvementArea) {
      errors.improvementArea = 'Please select what you would like to improve.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tierInterest: initialOptions?.tierInterest,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        receivedAt?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(payload.error ?? 'Unable to submit your request right now.');
        return;
      }

      setSuccess({
        referenceId: payload.referenceId ?? 'LE-CONFIRMED',
        receivedAt: payload.receivedAt ?? new Date().toISOString(),
      });
    } catch {
      setSubmitError(
        'A network interruption occurred. Please try again or reach us directly via email or WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="pt-16 pb-14 sm:pt-20 sm:pb-16 border-b border-[#C9A45C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <SectionKicker>Private enquiries</SectionKicker>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08]">
              Book a confidential call
            </h1>
            <p className="text-lg text-[#A8A296] leading-relaxed">
              Tell us a little about your venue or business, and we will schedule a brief,
              confidential 10-minute introductory conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Split: Direct Contact Info + Enquiry Form */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct Channels */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="surface-card rounded-sm p-7 sm:p-8 space-y-6">
              <div className="space-y-2 pb-5 border-b border-[#C9A45C]/15">
                <p className="text-xs tracking-[0.16em] text-[#C9A45C]">Direct access</p>
                <p className="text-sm text-[#A8A296] leading-relaxed">
                  A brief, confidential 10-minute introductory conversation is always our first
                  step.
                </p>
              </div>

              <div className="space-y-5">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="group flex items-start gap-4 p-3 -mx-3 rounded-sm hover:bg-[#17171B] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#A8A296]">Write to us</p>
                    <p className="text-base text-[#F4F1EA] group-hover:text-[#E2C789] transition-colors mt-0.5">
                      {BRAND_CONTACT.email}
                    </p>
                  </div>
                </a>

                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="group flex items-start gap-4 p-3 -mx-3 rounded-sm hover:bg-[#17171B] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#A8A296]">Call</p>
                    <p className="text-base text-[#F4F1EA] group-hover:text-[#E2C789] transition-colors tabular-nums mt-0.5">
                      {BRAND_CONTACT.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={BRAND_CONTACT.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 p-3 -mx-3 rounded-sm hover:bg-[#17171B] transition-colors"
                >
                  <Send className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#A8A296]">Telegram</p>
                    <p className="text-base text-[#F4F1EA] group-hover:text-[#E2C789] transition-colors mt-0.5">
                      {BRAND_CONTACT.telegramHandle}
                    </p>
                    <p className="text-xs text-[#A8A296] mt-0.5">Chat with us on Telegram.</p>
                  </div>
                </a>

                <a
                  href={BRAND_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 p-3 -mx-3 rounded-sm hover:bg-[#17171B] transition-colors"
                >
                  <MessageCircle
                    className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#A8A296]">WhatsApp</p>
                    <p className="text-base text-[#F4F1EA] group-hover:text-[#E2C789] transition-colors tabular-nums mt-0.5">
                      {BRAND_CONTACT.phone}
                    </p>
                    <p className="text-xs text-[#A8A296] mt-0.5">Start a WhatsApp conversation.</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 pt-3 border-t border-[#C9A45C]/15">
                  <MapPin className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#A8A296]">Based in</p>
                    <p className="text-base text-[#F4F1EA] mt-0.5">{BRAND_CONTACT.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Confidential Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121215] border border-[#C9A45C]/25 rounded-sm p-6 sm:p-9 lg:p-10">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 space-y-6"
                >
                  <div className="inline-flex items-center gap-3 text-[#E2C789]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs tracking-[0.18em] font-medium">Request received</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">
                    Thank you. Your enquiry is in safe hands.
                  </h2>
                  <p className="text-base text-[#A8A296] leading-relaxed">
                    Your request has been saved securely for review directly by our lead auditor,
                    Hawi Kumsa. We will reach out shortly to arrange your confidential 10-minute
                    introductory call.
                  </p>
                  <div className="p-4 bg-[#0B0B0C] border border-[#C9A45C]/20 rounded-sm flex flex-wrap items-center justify-between gap-4 text-xs">
                    <span className="text-[#A8A296]">Reference</span>
                    <span className="text-[#E2C789] font-medium tabular-nums">
                      {success.referenceId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(null);
                      setForm({
                        name: '',
                        organisation: '',
                        email: '',
                        phone: '',
                        sector: '',
                        improvementArea: IMPROVEMENT_OPTIONS[0],
                        message: '',
                        website: '',
                      });
                    }}
                    className="text-sm text-[#C9A45C] hover:text-[#E2C789] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website-honeypot">Leave this field empty</label>
                    <input
                      id="website-honeypot"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-sm bg-red-950/40 border border-red-400/40 text-sm text-red-200"
                    >
                      <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-sm text-[#F4F1EA]">
                        Your name <span className="text-[#C9A45C]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          setFieldErrors((p) => ({ ...p, name: '' }));
                        }}
                        placeholder="e.g. Dawit Tadesse"
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] placeholder:text-[#A8A296]/50 focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors"
                      />
                      {fieldErrors.name && (
                        <p className="flex items-center gap-1.5 text-xs text-red-300">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-org" className="block text-sm text-[#F4F1EA]">
                        Business or organisation <span className="text-[#C9A45C]">*</span>
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        required
                        value={form.organisation}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, organisation: e.target.value }));
                          setFieldErrors((p) => ({ ...p, organisation: '' }));
                        }}
                        placeholder="Venue, hotel, or development name"
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] placeholder:text-[#A8A296]/50 focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors"
                      />
                      {fieldErrors.organisation && (
                        <p className="flex items-center gap-1.5 text-xs text-red-300">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.organisation}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-sm text-[#F4F1EA]">
                        Email <span className="text-[#C9A45C]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, email: e.target.value }));
                          setFieldErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="name@company.et"
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] placeholder:text-[#A8A296]/50 focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors"
                      />
                      {fieldErrors.email && (
                        <p className="flex items-center gap-1.5 text-xs text-red-300">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="block text-sm text-[#F4F1EA]">
                        Phone <span className="text-[#C9A45C]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, phone: e.target.value }));
                          setFieldErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="+251 9..."
                        className="w-full min-h-[46px] px-4 py-2.5 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] placeholder:text-[#A8A296]/50 focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors tabular-nums"
                      />
                      {fieldErrors.phone && (
                        <p className="flex items-center gap-1.5 text-xs text-red-300">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fieldErrors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Sector Choice */}
                  <div className="space-y-2.5">
                    <span className="block text-sm text-[#F4F1EA]">
                      Sector <span className="text-[#C9A45C]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Business sector"
                      className="flex flex-wrap gap-2.5"
                    >
                      {SECTORS.map((sector) => {
                        const selected = form.sector === sector;
                        return (
                          <button
                            key={sector}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setForm((p) => ({ ...p, sector }));
                              setFieldErrors((p) => ({ ...p, sector: '' }));
                            }}
                            className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm rounded-sm border transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                              selected
                                ? 'bg-[#C9A45C]/18 border-[#C9A45C] text-[#E2C789]'
                                : 'bg-[#0B0B0C] border-[#C9A45C]/20 text-[#A8A296] hover:text-[#F4F1EA] hover:border-[#C9A45C]/45'
                            }`}
                          >
                            {sector}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.sector && (
                      <p className="flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.sector}</span>
                      </p>
                    )}
                  </div>

                  {/* What would you like to improve? */}
                  <div className="space-y-2">
                    <label htmlFor="contact-improve" className="block text-sm text-[#F4F1EA]">
                      What would you like to improve? <span className="text-[#C9A45C]">*</span>
                    </label>
                    <select
                      id="contact-improve"
                      value={form.improvementArea}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, improvementArea: e.target.value }));
                        setFieldErrors((p) => ({ ...p, improvementArea: '' }));
                      }}
                      className="w-full min-h-[46px] px-4 py-2.5 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors"
                    >
                      {IMPROVEMENT_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#121215] text-[#F4F1EA]">
                          {option}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.improvementArea && (
                      <p className="flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.improvementArea}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-sm text-[#F4F1EA]">
                      Anything else we should know?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Optional context on your property, guest journey, or preferred times for a 10-minute call."
                      className="w-full px-4 py-3 bg-[#0B0B0C] border border-[#C9A45C]/25 rounded-sm text-sm text-[#F4F1EA] placeholder:text-[#A8A296]/50 focus:outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 space-y-4">
                    <PrimaryButton
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? 'Submitting securely...' : 'Request my confidential call'}
                    </PrimaryButton>

                    <div className="space-y-1 text-xs text-[#A8A296] leading-relaxed">
                      <p>
                        Your inquiry is strictly confidential and reviewed directly by our lead
                        auditor.
                      </p>
                      <p className="text-[#C9A45C]/90">
                        Your request is saved securely for review. No email app needed.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
