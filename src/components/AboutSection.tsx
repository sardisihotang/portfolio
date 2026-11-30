import { ExternalLink, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { LanyardBadge } from './LanyardBadge';
import { SectionHeader } from './SectionHeader';
import { TimelineSection } from './TimelineSection';

// Mengubah URL di dalam bio menjadi link yang bisa diklik
function renderBio(text: string) {
  return text.split(/(https?:\/\/\S+)/g).map((part, i) =>
    part.startsWith('http') ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-words text-[var(--accent)] hover:underline"
      >
        {part.replace(/^https?:\/\/(www\.)?/, '').replace(/(-a44350293)?\/$/, '')}
      </a>
    ) : (
      part
    )
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          title="About"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Interactive Draggable Lanyard Badge */}
          <div className="lg:col-span-4">
            <LanyardBadge />
          </div>

          {/* Right Column: Concise Bio + System-Info Panel */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-8">
            <p className="max-w-2xl text-base leading-[1.75] text-[var(--text)] sm:text-lg">
              {renderBio(profile.bio)}
            </p>

            {/* System-Info Facts Panel */}
            <div className="clip-chamfer-md border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Profil Singkat</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] tabular-nums">
                  {profile.coordinates}
                </span>
              </div>

              <dl className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
                {profile.facts.map((fact, idx) => (
                  <div
                    key={fact.label}
                    className={`flex flex-col gap-1.5 px-5 py-4 ${
                      idx >= 2 ? 'sm:border-t sm:border-[var(--border)]' : ''
                    } ${idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border)]' : ''}`}
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {fact.label}
                    </dt>
                    <dd
                      className={`font-mono text-sm font-medium ${
                        fact.label === 'Status' ? 'text-[var(--amber)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {fact.href ? (
                        <a
                          href={fact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
                        >
                          <span>{fact.value}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Toggleable Experience & Education Timeline inside About tab */}
        <TimelineSection />
      </div>
    </section>
  );
}