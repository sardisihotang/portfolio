import { BarChart3, Code2, Database, FileSpreadsheet } from 'lucide-react';
import {
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siLaravel,
  siLooker,
  siMysql,
  siPhp,
  siTailwindcss,
} from 'simple-icons';
import { skillCategories } from '../data/skills';
import type { SkillIconKey } from '../data/types';
import { SectionHeader } from './SectionHeader';

const TIER_STYLES: Record<'CORE' | 'PROD' | 'ACTIVE', string> = {
  CORE: 'text-[var(--accent)] border-[var(--accent)]/40 bg-[var(--accent)]/10',
  PROD: 'text-[var(--text)] border-[var(--border)] bg-[var(--surface-2)]',
  ACTIVE: 'text-[var(--amber)] border-[var(--amber)]/40 bg-[var(--amber)]/10',
};

const SIMPLE_ICON_MAP: Partial<Record<SkillIconKey, { path: string; title: string }>> = {
  lookerstudio: siLooker,
  mysql: siMysql,
  laravel: siLaravel,
  php: siPhp,
  javascript: siJavascript,
  htmlcss: siHtml5,
  tailwindcss: siTailwindcss,
  git: siGit,
  figma: siFigma,
};

function SkillIcon({ iconKey }: { iconKey: SkillIconKey }) {
  const si = SIMPLE_ICON_MAP[iconKey];
  if (si) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 fill-current text-[var(--accent)]"
        aria-hidden="true"
      >
        <path d={si.path} />
      </svg>
    );
  }

  switch (iconKey) {
    case 'powerbi':
      return <BarChart3 className="h-4 w-4 shrink-0 text-[var(--amber)]" aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet className="h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />;
    case 'sql':
      return <Database className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />;
    case 'vscode':
    default:
      return <Code2 className="h-4 w-4 shrink-0 text-[var(--secondary)]" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          title="Toolkit"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillCategories.map((category) => (
            <article
              key={category.id}
              className="clip-chamfer-md flex flex-col border border-[var(--border)] bg-[var(--surface)]"
            >
              {/* Terminal Category Header */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    {category.code}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text)]">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                  {String(category.items.length).padStart(2, '0')} TOOLS
                </span>
              </div>

              <p className="border-b border-[var(--border)] px-5 py-3 font-sans text-xs leading-relaxed text-[var(--muted)]">
                {category.summary}
              </p>

              {/* Categorized Tool Rows with Tooltips */}
              <ul className="divide-y divide-[var(--border)]">
                {category.items.map((item) => {
                  const tooltipId = `tooltip-${category.id}-${item.iconKey}`;
                  return (
                    <li
                      key={item.name}
                      tabIndex={0}
                      aria-describedby={tooltipId}
                      className="group relative px-5 py-3.5 transition-colors hover:bg-[var(--surface-2)] focus-visible:bg-[var(--surface-2)] focus-visible:outline-none"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--bg)]">
                            <SkillIcon iconKey={item.iconKey} />
                          </span>
                          <span className="truncate font-mono text-sm font-medium text-[var(--text)]">
                            {item.name}
                          </span>
                        </div>

                        <span
                          className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${TIER_STYLES[item.tier]}`}
                        >
                          {item.tier}
                        </span>
                      </div>

                      <p className="mt-1.5 pl-[42px] font-sans text-xs leading-relaxed text-[var(--muted)]">
                        {item.detail}
                      </p>

                      {/* Accessible Hover/Focus Tooltip */}
                      <div
                        id={tooltipId}
                        role="tooltip"
                        className="pointer-events-none invisible absolute right-5 bottom-full z-20 mb-1 max-w-xs border border-[var(--accent)]/40 bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--text)] opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                      >
                        {item.tooltip}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
