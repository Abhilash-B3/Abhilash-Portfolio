import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormPayload,
  type ContactValidationErrors,
} from '../utils/whatsapp';
import { SectionHeading } from './SectionHeading';
import { SocialLinks } from './SocialLinks';

const INITIAL_FORM: ContactFormPayload = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (preparedUrl) {
      setPreparedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedUrl(null);
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppUrl(formData);
    setPreparedUrl(whatsappUrl);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="contact"
      className="border-b border-[#E2E8F0] bg-[#F4F6FA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an Idea? Let's Build Something Innovative."
          description="Looking for an AI/ML partner, full-stack collaborator, or exploring new opportunities? Reach out directly or send a message via WhatsApp."
        />

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Contact Info + Exclusive Resume Download */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_6px_24px_rgba(10,19,36,0.03)]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#F4F6FA]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F4F6FA] text-[#3B69B0] transition-colors group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                  <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-[#5D697A]">
                    Email Address
                  </p>
                  <p className="mt-0.5 truncate font-display text-[15.5px] font-bold text-[#0A1324]">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#F4F6FA]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F4F6FA] text-[#3B69B0] transition-colors group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                  <Phone className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-[12.5px] font-medium text-[#5D697A]">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="mt-0.5 font-display text-[15.5px] font-bold text-[#0A1324] tabular-nums">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F4F6FA] text-[#3B69B0]">
                  <MapPin className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-[12.5px] font-medium text-[#5D697A]">
                    Location
                  </p>
                  <p className="mt-0.5 font-display text-[15.5px] font-bold text-[#0A1324]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Dedicated Resume Download Card (sole Resume CTA on the site) */}
            <div className="rounded-xl border border-[#CBD5E1] bg-[#0A1324] p-6 text-white shadow-[0_14px_34px_rgba(10,19,36,0.14)]">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#8BB8F0]">
                  <FileText className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <div>
                  <h3 className="font-display text-[16.5px] font-bold text-white">
                    Resume / Curriculum Vitae
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-300">
                    Download a complete summary of experience, projects, skills, and education.
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-[#0A1324] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8EFF9]"
              >
                <Download className="h-4 w-4" strokeWidth={2.1} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Professional Profiles */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white px-5 py-4">
              <span className="font-display text-[14px] font-bold text-[#0A1324]">
                Professional Profiles
              </span>
              <SocialLinks
                variant="default"
                includeEmail={false}
                includeWhatsApp={false}
              />
            </div>
          </motion.div>

          {/* Right Column: Validated WhatsApp Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-[0_10px_32px_rgba(10,19,36,0.04)] sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-[13.5px] font-semibold text-[#0A1324]"
                  >
                    Full Name <span className="text-[#3B69B0]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'error-fullName' : undefined
                    }
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-lg border bg-[#F4F6FA] px-4 py-2.5 text-[14.5px] text-[#0A1324] placeholder:text-[#94A3B8] transition-colors focus:bg-white ${
                      errors.fullName
                        ? 'border-red-600'
                        : 'border-[#E2E8F0] focus:border-[#3B69B0]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13.5px] font-semibold text-[#0A1324]"
                  >
                    Email Address <span className="text-[#3B69B0]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className={`mt-2 w-full rounded-lg border bg-[#F4F6FA] px-4 py-2.5 text-[14.5px] text-[#0A1324] placeholder:text-[#94A3B8] transition-colors focus:bg-white ${
                      errors.email
                        ? 'border-red-600'
                        : 'border-[#E2E8F0] focus:border-[#3B69B0]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[13.5px] font-semibold text-[#0A1324]"
                >
                  Subject <span className="text-[#3B69B0]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'error-subject' : undefined
                  }
                  placeholder="Project collaboration, role inquiry, or AI consultation"
                  className={`mt-2 w-full rounded-lg border bg-[#F4F6FA] px-4 py-2.5 text-[14.5px] text-[#0A1324] placeholder:text-[#94A3B8] transition-colors focus:bg-white ${
                    errors.subject
                      ? 'border-red-600'
                      : 'border-[#E2E8F0] focus:border-[#3B69B0]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13.5px] font-semibold text-[#0A1324]"
                >
                  Message <span className="text-[#3B69B0]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'error-message' : undefined
                  }
                  placeholder="Share details about your opportunity, project scope, or collaboration idea..."
                  className={`mt-2 w-full resize-y rounded-lg border bg-[#F4F6FA] px-4 py-3 text-[14.5px] text-[#0A1324] placeholder:text-[#94A3B8] transition-colors focus:bg-white ${
                    errors.message
                      ? 'border-red-600'
                      : 'border-[#E2E8F0] focus:border-[#3B69B0]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A1324] px-5 py-3.5 text-[14px] font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#3B69B0] sm:w-auto sm:px-6 sm:text-[14.5px]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span>Send Message on WhatsApp</span>
                </motion.button>

                <p className="text-[12.5px] text-[#5D697A]">
                  Opens WhatsApp with your message prefilled for review before sending.
                </p>
              </div>

              {preparedUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-[#3B69B0]/30 bg-[#EEF4FC] p-4 text-[13.5px] text-[#0A1324]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3B69B0]"
                      strokeWidth={2}
                    />
                    <div className="space-y-2">
                      <p className="font-medium">
                        Your message has been prepared for WhatsApp. Please review it inside WhatsApp and press Send to deliver.
                      </p>
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#3B69B0] underline-offset-4 hover:underline"
                      >
                        <span>Open WhatsApp Chat Directly</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
