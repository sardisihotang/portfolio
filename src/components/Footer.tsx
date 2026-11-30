import { Terminal } from 'lucide-react';
import { profile } from '../data/profile';

interface FooterProps {
  konamiActive: boolean;
  onToggleKonami: () => void;
  // Tidak dipakai lagi. Dibiarkan opsional supaya App.tsx tidak error.
  isAdmin?: boolean;
  onOpenAdminModal?: () => void;
}

export function Footer({ konamiActive, onToggleKonami }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)]/85 py-6">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[var(--text)]">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-[11px] text-[var(--muted)]">
            Jakarta, Indonesia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleKonami}
            title="Fitur tersembunyi: ketik ↑ ↑ ↓ ↓ ← → ← → B A di keyboard atau klik di sini"
            className={`inline-flex h-9 items-center gap-1.5 border px-3 font-mono text-[11px] tracking-[0.08em] transition-colors ${
              konamiActive
                ? 'border-[var(--amber)] bg-[var(--amber)]/15 text-[var(--amber)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{konamiActive ? 'MODE GLITCH: AKTIF' : '↑↑↓↓←→←→BA'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}