import { useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { GuestbookSection } from './GuestbookSection';
import { SectionHeader } from './SectionHeader';
import { SocialIcon } from './SocialIcons';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

interface ContactSectionProps {
  isAdmin: boolean;
  adminSessionTick: number;
}

export function ContactSection({ isAdmin, adminSessionTick }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'success' || submitState === 'error') {
      setSubmitState('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmitState('error');
      setStatusMessage('Perbaiki dulu kolom yang ditandai sebelum mengirim.');
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    if (profile.formspreeEndpoint) {
      try {
        const res = await fetch(profile.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setSubmitState('success');
        setStatusMessage('Pesan terkirim. Saya akan segera membalas lewat email.');
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setSubmitState('error');
        setStatusMessage(
          `Pesan gagal terkirim. Silakan kirim email langsung ke ${profile.email}.`
        );
      }
      return;
    }

    const mailtoHref = buildMailtoHref(profile.email, values);
    setSubmitState('success');
    setStatusMessage(
      `Pesan siap dikirim ke ${profile.email}. Jika aplikasi email tidak terbuka otomatis, gunakan tautan di bawah.`
    );
    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    anchor.click();
  };

  const mailtoFallbackHref = buildMailtoHref(profile.email, {
    name: values.name || 'Pengunjung Portofolio',
    email: values.email || 'visitor@example.com',
    subject: values.subject || 'Pertanyaan Proyek',
    message: values.message || '',
  });

  return (
    <section id="contact" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          title="Contact"
          subtitle="Kontak langsung, formulir pesan, dan buku tamu."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Email Langsung
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block break-all font-mono text-base font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                {profile.email}
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-10 items-center gap-2 border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-10 items-center gap-2 border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buka Aplikasi Email</span>
                </a>
              </div>
            </div>

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--surface-2)]"
                >
                  <div className="flex items-center gap-3">
                    <SocialIcon id={social.id} className="h-4 w-4 text-[var(--accent)]" />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                        {social.label}
                      </p>
                      <p className="font-mono text-sm text-[var(--text)]">{social.handle}</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="clip-chamfer-md space-y-5 border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Nama lengkap Anda"
                    className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 font-mono text-xs text-[var(--danger)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="nama@perusahaan.com"
                    className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 font-mono text-xs text-[var(--danger)]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Subjek
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Dashboard / Website / Peluang Kerja"
                  className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.subject && (
                  <p id="error-subject" role="alert" className="mt-1.5 font-mono text-xs text-[var(--danger)]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Ceritakan kebutuhan proyek atau posisi yang ditawarkan..."
                  className="w-full border border-[var(--border)] bg-[var(--bg)] p-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p id="error-message" role="alert" className="mt-1.5 font-mono text-xs text-[var(--danger)]">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role={submitState === 'error' ? 'alert' : 'status'}
                  className={`flex flex-col gap-2 border p-4 font-mono text-xs ${submitState === 'success'
                      ? 'border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--text)]'
                      : 'border-[var(--danger)]/60 bg-[var(--danger)]/10 text-[var(--danger)]'
                    }`}
                >
                  <div className="flex items-start gap-2">
                    {submitState === 'success' ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" aria-hidden="true" />
                    )}
                    <span>{statusMessage}</span>
                  </div>
                  {submitState === 'success' && !profile.formspreeEndpoint && (
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1.5 self-start text-[var(--accent)] underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Buka draf email</span>
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="font-mono text-[11px] text-[var(--muted)]">
                  Target balasan: dalam 24 jam
                </p>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="clip-chamfer-sm inline-flex h-11 items-center gap-2 bg-[var(--accent)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white dark:text-[#0A0F1C] transition-colors hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{submitState === 'submitting' ? 'Mengirim...' : 'Kirim Pesan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Public Guestbook / Visitor Comments */}
        <GuestbookSection isAdmin={isAdmin} adminSessionTick={adminSessionTick} />
      </div>
    </section>
  );
}