interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  asH1?: boolean;
}

export function SectionHeader({ index, title, subtitle, asH1 = true }: SectionHeaderProps) {
  const HeadingTag = asH1 ? 'h1' : 'h2';
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-[var(--border)] pb-6 md:flex-row md:items-end md:justify-between">
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className="font-display text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-4xl"
        >
          {index}
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            {index} / {title}
          </p>
          <HeadingTag className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            {title}
          </HeadingTag>
        </div>
      </div>

      {subtitle && (
        <p className="max-w-md font-sans text-sm leading-relaxed text-[var(--muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
