import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Globe, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface DetailModalPayload {
  kind: 'project' | 'certificate';
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  fullDescription: string;
  metaItems: string[];
  tags?: string[];
  isPlaceholder?: boolean;
  links: Array<{
    label: string;
    href: string;
    icon: 'live' | 'repo' | 'external';
  }>;
}

interface DetailModalProps {
  item: DetailModalPayload | null;
  onClose: () => void;
}

export function DetailModal({ item, onClose }: DetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1C]/80 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="clip-chamfer-lg relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                {item.subtitle}
              </p>
            </div>
            <h3
              id="detail-modal-title"
              className="mt-1 truncate font-display text-lg font-bold text-[var(--text)] sm:text-xl"
            >
              {item.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="border-b border-[var(--border)] bg-[var(--bg)] p-4 sm:p-6">
          <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface-2)]">
            <ResilientImage
              src={item.image}
              alt={item.imageAlt}
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Body Details */}
        <div className="space-y-6 p-5 sm:p-6">
          {item.metaItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--muted)] tabular-nums">
              {item.metaItems.map((meta, idx) => (
                <span key={`${meta}-${idx}`} className="inline-flex items-center gap-3">
                  <span>{meta}</span>
                  {idx < item.metaItems.length - 1 && (
                    <span className="opacity-50" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          )}

          <p className="font-sans text-sm leading-[1.75] text-[var(--text)] sm:text-base">
            {item.fullDescription}
          </p>

          {item.tags && item.tags.length > 0 && (
            <div className="border-t border-[var(--border)] pt-4">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Stack &amp; Components
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--accent)]">
                {item.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <span>{tag}</span>
                    {idx < item.tags!.length - 1 && (
                      <span className="text-[var(--muted)]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {item.links.map((link, idx) => (
                <a
                  key={`${link.label}-${idx}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`clip-chamfer-sm inline-flex h-10 items-center gap-2 px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    idx === 0
                      ? 'bg-[var(--accent)] text-white dark:text-[#0A0F1C] hover:brightness-110'
                      : 'border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {link.icon === 'repo' ? (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  ) : link.icon === 'live' ? (
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
