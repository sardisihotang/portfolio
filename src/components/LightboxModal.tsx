import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPayload {
  title: string;
  issuer: string;
  image: string;
  imageAlt: string;
  credentialUrl: string;
  isPlaceholder?: boolean;
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate preview: ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1C]/88 p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative flex w-full max-w-4xl flex-col border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-base font-semibold text-[var(--text)]">
                {item.title}
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--muted)]">{item.issuer}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-xs text-[var(--accent)] hover:border-[var(--accent)]"
            >
              <span>Verify</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close certificate preview"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-[#0A0F1C] p-4 sm:p-6">
          <div className="mx-auto max-h-[75vh] w-full overflow-hidden border border-[var(--border)]">
            <ResilientImage
              src={item.image}
              alt={item.imageAlt}
              eager
              className="mx-auto max-h-[72vh] w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
