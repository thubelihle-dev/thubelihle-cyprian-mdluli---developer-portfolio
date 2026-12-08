import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { personalProfile } from '../data/profile';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioFilters';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const hasGithub = Boolean(personalProfile.githubUrl.trim());
  const hasLinkedin = Boolean(personalProfile.linkedinUrl.trim());

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formValues);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(personalProfile.email, formValues);
    setPreparedMailto(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    const draftText = `To: ${personalProfile.email}\nSubject: ${formValues.subject.trim()}\n\n${formValues.message.trim()}\n\nFrom: ${formValues.name.trim()} (${formValues.email.trim()})`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#e2e4eb] dark:border-white/12 bg-gradient-to-b from-[#fbfcfe] to-[#eff2f9]/55 dark:from-[#10111a] dark:to-[#141622] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07. Contact"
          title="Start a conversation"
          description="Open to junior developer opportunities, collaborative learning projects, and software engineering mentorship."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Static Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6 space-y-5 shadow-ekhaya">
              <div>
                <p className="text-xs font-medium text-[#595d69] dark:text-[#9fa4b2]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${personalProfile.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8] hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#5a37d1] dark:text-[#8a63fe] shrink-0" aria-hidden="true" />
                  <span>{personalProfile.email}</span>
                </a>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4eb] dark:border-white/15 px-3 py-2 text-xs font-medium text-[#595d69] dark:text-[#c7cbd6] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2b7a1e] dark:text-[#73d25d]" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e2e4eb] dark:border-white/12">
                <p className="text-xs font-medium text-[#595d69] dark:text-[#9fa4b2] mb-2">
                  Location
                </p>
                <p className="text-sm font-medium text-[#14161b] dark:text-[#f8f8f8]">
                  {personalProfile.location}
                </p>
              </div>

              {(hasGithub || hasLinkedin) ? (
                <div className="pt-4 border-t border-[#e2e4eb] dark:border-white/12">
                  <p className="text-xs font-medium text-[#595d69] dark:text-[#9fa4b2] mb-3">
                    Developer Profiles
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {hasGithub ? (
                      <a
                        href={personalProfile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4eb] dark:border-white/15 px-3.5 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {hasLinkedin ? (
                      <a
                        href={personalProfile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4eb] dark:border-white/15 px-3.5 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right: Static Mailto Composer Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6 sm:p-8 space-y-5 shadow-ekhaya"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formValues.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="e.g. Sipho Dlamini"
                    className="w-full rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-[#fbfcfe] dark:bg-[#10111a] px-3.5 py-2.5 text-sm text-[#14161b] dark:text-[#f8f8f8] placeholder:text-[#595d69]/70 dark:placeholder:text-[#9fa4b2]/60 focus:border-[#5a37d1] dark:focus:border-[#8a63fe] focus:outline-none focus:ring-2 focus:ring-[#8a63fe]/40"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-[#fbfcfe] dark:bg-[#10111a] px-3.5 py-2.5 text-sm text-[#14161b] dark:text-[#f8f8f8] placeholder:text-[#595d69]/70 dark:placeholder:text-[#9fa4b2]/60 focus:border-[#5a37d1] dark:focus:border-[#8a63fe] focus:outline-none focus:ring-2 focus:ring-[#8a63fe]/40"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  className="w-full rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-[#fbfcfe] dark:bg-[#10111a] px-3.5 py-2.5 text-sm text-[#14161b] dark:text-[#f8f8f8] placeholder:text-[#595d69]/70 dark:placeholder:text-[#9fa4b2]/60 focus:border-[#5a37d1] dark:focus:border-[#8a63fe] focus:outline-none focus:ring-2 focus:ring-[#8a63fe]/40"
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formValues.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your opportunity or question..."
                  className="w-full rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-[#fbfcfe] dark:bg-[#10111a] px-3.5 py-2.5 text-sm text-[#14161b] dark:text-[#f8f8f8] placeholder:text-[#595d69]/70 dark:placeholder:text-[#9fa4b2]/60 focus:border-[#5a37d1] dark:focus:border-[#8a63fe] focus:outline-none focus:ring-2 focus:ring-[#8a63fe]/40"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#595d69] dark:text-[#9fa4b2]">
                  Static portfolio form — prepares an email draft for your mail client.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-[#fcfcfc] transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Email</span>
                </button>
              </div>

              {preparedMailto ? (
                <div
                  role="status"
                  data-testid="contact-prepared-panel"
                  className="rounded-xl border border-[#5a37d1]/35 bg-[#eff2f9] dark:bg-[#272833] p-4 space-y-3"
                >
                  <p className="text-sm font-medium text-[#14161b] dark:text-[#f8f8f8]">
                    Your email draft is ready to send via your email app.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#5a37d1] px-4 py-2 text-xs font-semibold text-[#fcfcfc] hover:bg-[#4b2bb8] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] px-3.5 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2b7a1e] dark:text-[#73d25d]" aria-hidden="true" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
