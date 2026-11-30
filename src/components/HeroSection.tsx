import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import type { TabId } from '../data/types';
import { DigitalIdCard } from './DigitalIdCard';
import { SocialIcon } from './SocialIcons';
import { TypingLoop } from './TypingLoop';

interface HeroSectionProps {
  onSelectTab: (tab: TabId) => void;
}

export function HeroSection({ onSelectTab }: HeroSectionProps) {
  const heroSocials = socials.filter(
    (s) => s.id === 'github' || s.id === 'linkedin' || s.id === 'email'
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-8.5rem)] items-center py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between gap-7 lg:col-span-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <a
                href={profile.locationMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {profile.locationLabel}
              </a>
              {profile.coordinates && (
                <>
                  <span className="text-[var(--muted)]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[var(--muted)] tabular-nums">{profile.coordinates}</span>
                </>
              )}
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                00 / PROFIL
              </p>
              <h1 className="glitch-once font-display text-4xl font-bold leading-[1.05] tracking-tight text-[var(--text)] sm:text-5xl xl:text-6xl text-balance">
                {profile.name}
              </h1>
              <p className="font-display text-xl font-semibold tracking-wide text-[var(--accent)] sm:text-2xl">
                {profile.role}
              </p>
            </div>

            {/* Looping Typewriter Specialization */}
            <div className="min-h-[2.25rem] border-l-2 border-[var(--accent)] pl-3.5">
              <TypingLoop phrases={profile.typingPhrases} />
            </div>

            <p className="max-w-xl font-sans text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Lulusan S1 Sistem Informasi Universitas Gunadarma dengan sertifikasi BNSP Data Analyst. 
              Memiliki pengalaman proyek dalam pengolahan dan analisis data, mulai dari data cleaning dan 
              exploratory data analysis (EDA) hingga pembuatan dashboard menggunakan Power BI, Looker Studio, 
              Excel, dan Python. Mengembangkan website kasir dan manajemen bengkel berbasis Laravel dan MySQL 
              yang digunakan di dua bengkel motor. Juga menerapkan market basket analysis menggunakan algoritma 
              Apriori dan FP-Growth pada data transaksi bengkel untuk mengidentifikasi pola pembelian.
            </p>

            {/* Primary & Secondary CTAs -> Tab Switch */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTab('projects');
                }}
                className="clip-chamfer-md inline-flex h-12 items-center gap-2.5 bg-[var(--accent)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white dark:text-[#0A0F1C] whitespace-nowrap transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_24px_rgba(77,163,255,0.35)]"
              >
                <span>Lihat Proyek</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTab('contact');
                }}
                className="clip-chamfer-md inline-flex h-12 items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text)] whitespace-nowrap transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

          {/* Bottom Strip: Social Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              {heroSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  className="inline-flex h-11 items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Interactive Digital ID Card */}
        <div className="flex items-center justify-center lg:col-span-6">
          <DigitalIdCard />
        </div>
      </div>
    </section>
  );
}