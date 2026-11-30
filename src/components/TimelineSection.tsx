import { experienceConfig } from '../data/experience';

export function TimelineSection() {
  if (!experienceConfig.enabled || experienceConfig.entries.length === 0) {
    return null;
  }

  return (
    <div className="mt-14 border-t border-[var(--border)] pt-12">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            01. / HISTORY LOG
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
            Experience &amp; Education
          </h3>
        </div>
      </div>

      <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-[var(--border)] md:before:left-[195px]">
        {experienceConfig.entries.map((entry) => (
          <article
            key={entry.id}
            className="relative grid grid-cols-1 gap-3 pl-10 md:grid-cols-[180px_1fr] md:gap-10 md:pl-0"
          >
            {/* Period Column */}
            <div className="md:pt-1 md:text-right">
              <span className="font-mono text-xs font-medium tracking-[0.1em] text-[var(--accent)] tabular-nums">
                {entry.period}
              </span>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                {entry.type}
              </p>
            </div>

            {/* Spine Marker */}
            <span
              aria-hidden="true"
              className="clip-chamfer-sm absolute top-1.5 left-[9px] h-3.5 w-3.5 border border-[var(--accent)] bg-[var(--bg)] md:left-[189px]"
            />

            {/* Entry Card */}
            <div className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-[var(--text)]">
                  {entry.title}
                </h4>
                <span className="font-mono text-xs text-[var(--muted)]">{entry.location}</span>
              </div>

              <p className="mt-1 font-mono text-xs font-medium text-[var(--amber)]">
                {entry.organization}
              </p>

              <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--muted)]">
                {entry.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                {entry.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < entry.stack.length - 1 && (
                      <span className="opacity-50" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
