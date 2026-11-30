import { useEffect, useRef, useState } from 'react';
import { Lock, LogOut, ShieldCheck, X } from 'lucide-react';
import {
  formatFriendlySupabaseError,
  saveDemoAdminFlag,
} from '../utils/guestbookLogic';
import { getSupabaseClient, isSupabaseConfigured } from '../utils/supabaseClient';

interface AdminModalProps {
  open: boolean;
  isAdmin: boolean;
  onClose: () => void;
  onAdminChanged: (nextAdmin: boolean) => void;
}

export function AdminModal({
  open,
  isAdmin,
  onClose,
  onAdminChanged,
}: AdminModalProps) {
  const liveMode = isSupabaseConfigured();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled])'
          )
        );
        if (focusables.length < 2) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const handleSupabaseLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Enter your Supabase Auth admin email and password.');
      return;
    }

    setLoading(true);
    try {
      const supabase = await getSupabaseClient();
      if (!supabase) return;

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;

      const { data: adminCheck, error: rpcError } = await supabase.rpc('is_admin');
      if (rpcError) throw rpcError;

      if (!adminCheck) {
        await supabase.auth.signOut();
        setErrorMsg('This account is not authorized in public.admins.');
        onAdminChanged(false);
        return;
      }

      setEmail('');
      setPassword('');
      onAdminChanged(true);
      onClose();
    } catch (err) {
      setErrorMsg(formatFriendlySupabaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      if (!liveMode) {
        saveDemoAdminFlag(false);
        onAdminChanged(false);
        onClose();
        return;
      }
      const supabase = await getSupabaseClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
      onAdminChanged(false);
      onClose();
    } catch (err) {
      setErrorMsg(formatFriendlySupabaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoToggle = () => {
    const next = !isAdmin;
    saveDemoAdminFlag(next);
    onAdminChanged(next);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1C]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="clip-chamfer-md w-full max-w-md border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <h3 id="admin-modal-title" className="font-semibold text-[var(--text)]">
              Owner Moderation Access
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close admin modal"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {!liveMode ? (
            <div className="space-y-4">
              <p className="font-sans text-sm leading-relaxed text-[var(--muted)]">
                Running in local <strong className="text-[var(--text)]">Demo Mode</strong> (no
                Supabase keys set). You can toggle local admin preview to inspect Hide, Unhide, and
                Delete moderation controls on the Guestbook.
              </p>

              <button
                type="button"
                data-testid="demo-admin-toggle"
                onClick={handleDemoToggle}
                className={`clip-chamfer-sm inline-flex h-11 w-full items-center justify-center gap-2 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] ${
                  isAdmin
                    ? 'border border-[var(--danger)] bg-[var(--danger)]/15 text-[var(--danger)]'
                    : 'bg-[var(--accent)] text-white dark:text-[#0A0F1C]'
                }`}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isAdmin ? 'Disable Demo Admin Mode' : 'Enable Demo Admin Mode'}</span>
              </button>
            </div>
          ) : isAdmin ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border border-[var(--amber)]/45 bg-[var(--amber)]/10 p-3.5 font-mono text-xs text-[var(--amber)]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Admin session active. RLS allows hide/unhide &amp; delete on all entries.</span>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={() => void handleSignOut()}
                className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[var(--danger)] bg-[var(--danger)]/10 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--danger)] hover:bg-[var(--danger)] hover:text-white disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{loading ? 'Signing out...' : 'Sign Out Admin'}</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSupabaseLogin} className="space-y-4">
              <p className="font-sans text-xs leading-relaxed text-[var(--muted)]">
                Sign in with the Supabase Auth account registered in <code className="text-[var(--text)]">public.admins</code>.
              </p>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="font-mono text-xs text-[var(--danger)]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="clip-chamfer-sm inline-flex h-11 w-full items-center justify-center gap-2 bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white dark:text-[#0A0F1C] hover:brightness-110 disabled:opacity-60"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{loading ? 'Verifying...' : 'Sign In'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
