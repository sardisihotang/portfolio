import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Clock,
  Eye,
  EyeOff,
  Loader2,
  MessageSquarePlus,
  RefreshCw,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import type { GuestbookComment } from '../data/types';
import {
  COMMENT_COOLDOWN_SECONDS,
  COMMENT_MAX_MESSAGE,
  COMMENT_MAX_NAME,
  COMMENT_PAGE_SIZE,
  formatFriendlySupabaseError,
  formatRelativeTime,
  getAvatarTone,
  getInitials,
  getOrCreateDemoUserId,
  loadDemoComments,
  saveDemoComments,
  validateCommentInput,
} from '../utils/guestbookLogic';
import {
  getSupabaseClient,
  getTurnstileSiteKey,
  isSupabaseConfigured,
} from '../utils/supabaseClient';

interface GuestbookSectionProps {
  isAdmin: boolean;
  adminSessionTick: number;
}

export function GuestbookSection({ isAdmin, adminSessionTick }: GuestbookSectionProps) {
  const liveMode = isSupabaseConfigured();
  const turnstileKey = getTurnstileSiteKey();

  const [comments, setComments] = useState<GuestbookComment[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [page, setPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string>('');

  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [cooldown, setCooldown] = useState<number>(0);

  const [captchaToken, setCaptchaToken] = useState<string>('');
  const turnstileContainerRef = useRef<HTMLDivElement>(null);

  const [deleteTarget, setDeleteTarget] = useState<GuestbookComment | null>(null);
  const deleteCancelRef = useRef<HTMLButtonElement>(null);
  const deleteDialogRef = useRef<HTMLDivElement>(null);

  // Cooldown timer tick
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  // Optional Cloudflare Turnstile widget when VITE_TURNSTILE_SITE_KEY is configured
  useEffect(() => {
    if (!liveMode || !turnstileKey || !turnstileContainerRef.current) return;

    const w = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: { sitekey: string; callback: (token: string) => void }
        ) => string;
        remove?: (widgetId: string) => void;
      };
    };

    let widgetId: string | undefined;
    const mountWidget = () => {
      if (w.turnstile && turnstileContainerRef.current) {
        widgetId = w.turnstile.render(turnstileContainerRef.current, {
          sitekey: turnstileKey,
          callback: (token: string) => setCaptchaToken(token),
        });
      }
    };

    if (w.turnstile) {
      mountWidget();
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = mountWidget;
      document.head.appendChild(script);
    }

    return () => {
      if (widgetId && w.turnstile?.remove) {
        w.turnstile.remove(widgetId);
      }
    };
  }, [liveMode, turnstileKey]);

  const ensureSupabaseSession = useCallback(async () => {
    const supabase = await getSupabaseClient();
    if (!supabase) return null;

    const { data: sessionData } = await supabase.auth.getSession();
    let uid = sessionData.session?.user?.id || '';

    if (!uid) {
      const { data: anonData, error: anonError } = await supabase.auth.signInAnonymously(
        captchaToken ? { options: { captchaToken } } : undefined
      );
      if (anonError) {
        throw anonError;
      }
      uid = anonData.user?.id || '';
    }

    setCurrentUserId(uid);
    return { supabase, uid };
  }, [captchaToken]);

  const fetchComments = useCallback(
    async (pageIndex: number, append: boolean) => {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setErrorMsg('');

      try {
        if (!liveMode) {
          const uid = getOrCreateDemoUserId();
          setCurrentUserId(uid);
          const all = loadDemoComments().filter((c) => isAdmin || c.approved);
          const sorted = [...all].sort(
            (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)
          );
          const sliceEnd = (pageIndex + 1) * COMMENT_PAGE_SIZE;
          setTotalCount(sorted.length);
          setComments(sorted.slice(0, sliceEnd));
          setPage(pageIndex);
          return;
        }

        const sessionResult = await ensureSupabaseSession();
        if (!sessionResult) return;
        const { supabase } = sessionResult;

        const from = pageIndex * COMMENT_PAGE_SIZE;
        const to = from + COMMENT_PAGE_SIZE - 1;

        let query = supabase
          .from('comments')
          .select('id, user_id, name, message, approved, created_at', { count: 'exact' })
          .order('created_at', { ascending: false })
          .range(from, to);

        if (!isAdmin) {
          query = query.eq('approved', true);
        }

        const { data, count, error } = await query;
        if (error) throw error;

        const rows = (data || []) as GuestbookComment[];
        setTotalCount(count ?? rows.length);
        setComments((prev) => {
          if (!append) return rows;
          const seen = new Set(prev.map((c) => c.id));
          return [...prev, ...rows.filter((r) => !seen.has(r.id))];
        });
        setPage(pageIndex);
      } catch (err) {
        setErrorMsg(formatFriendlySupabaseError(err));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [ensureSupabaseSession, isAdmin, liveMode]
  );

  // Initial load + reload whenever admin session changes
  useEffect(() => {
    void fetchComments(0, false);
  }, [fetchComments, adminSessionTick]);

  // Periodic background re-fetch + window focus re-fetch to ensure admin-hidden comments are reconciled
  useEffect(() => {
    if (!liveMode) return;

    const handleRecheck = () => {
      if (document.visibilityState === 'visible') {
        void fetchComments(0, false);
      }
    };

    window.addEventListener('focus', handleRecheck);
    document.addEventListener('visibilitychange', handleRecheck);

    const intervalId = window.setInterval(handleRecheck, 60_000);

    return () => {
      window.removeEventListener('focus', handleRecheck);
      document.removeEventListener('visibilitychange', handleRecheck);
      window.clearInterval(intervalId);
    };
  }, [fetchComments, liveMode]);

  // Realtime subscription in Supabase live mode
  useEffect(() => {
    if (!liveMode) return;
    let active = true;
    let cleanupChannel: (() => void) | undefined;

    void (async () => {
      const supabase = await getSupabaseClient();
      if (!supabase || !active) return;

      const channel = supabase
        .channel('public:comments-guestbook')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'comments' },
          (payload) => {
            const incoming = payload.new as GuestbookComment;
            if (!incoming.approved && !isAdmin) return;
            setComments((prev) => {
              if (prev.some((c) => c.id === incoming.id)) return prev;
              return [incoming, ...prev];
            });
            setTotalCount((c) => c + 1);
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'comments' },
          (payload) => {
            const updated = payload.new as GuestbookComment;
            setComments((prev) => {
              if (!updated.approved && !isAdmin) {
                return prev.filter((c) => c.id !== updated.id);
              }
              const exists = prev.some((c) => c.id === updated.id);
              if (exists) {
                return prev.map((c) => (c.id === updated.id ? updated : c));
              }
              return [updated, ...prev];
            });
          }
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: 'comments' },
          (payload) => {
            const deletedId = (payload.old as { id?: string })?.id;
            if (!deletedId) return;
            setComments((prev) => prev.filter((c) => c.id !== deletedId));
            setTotalCount((c) => Math.max(0, c - 1));
          }
        )
        .subscribe();

      cleanupChannel = () => {
        void supabase.removeChannel(channel);
      };
    })();

    return () => {
      active = false;
      cleanupChannel?.();
    };
  }, [isAdmin, liveMode]);

  // Focus trap for delete confirmation dialog
  useEffect(() => {
    if (!deleteTarget) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    window.requestAnimationFrame(() => deleteCancelRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDeleteTarget(null);
      } else if (e.key === 'Tab' && deleteDialogRef.current) {
        const focusables = Array.from(
          deleteDialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])')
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
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [deleteTarget]);

  const handlePostComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldown > 0 || submitting) return;

    const validation = validateCommentInput({ name, message, honeypot });

    // Bot trap filled -> pretend success silently without DB write
    if (validation.isBotTrap) {
      setName('');
      setMessage('');
      setHoneypot('');
      return;
    }

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setErrorMsg('');

    try {
      if (!liveMode) {
        const uid = currentUserId || getOrCreateDemoUserId();
        setCurrentUserId(uid);
        const created: GuestbookComment = {
          id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          user_id: uid,
          name: validation.sanitizedName,
          message: validation.sanitizedMessage,
          approved: true,
          created_at: new Date().toISOString(),
        };
        const updated = [created, ...loadDemoComments()];
        saveDemoComments(updated);
        setComments((prev) => [created, ...prev]);
        setTotalCount((prev) => prev + 1);
        setName('');
        setMessage('');
        setCooldown(COMMENT_COOLDOWN_SECONDS);
        return;
      }

      const sessionResult = await ensureSupabaseSession();
      if (!sessionResult) return;
      const { supabase, uid } = sessionResult;

      const { data, error } = await supabase
        .from('comments')
        .insert({
          user_id: uid,
          name: validation.sanitizedName,
          message: validation.sanitizedMessage,
          approved: true,
        })
        .select('id, user_id, name, message, approved, created_at')
        .single();

      if (error) throw error;

      const inserted = data as GuestbookComment;
      setComments((prev) => {
        if (prev.some((c) => c.id === inserted.id)) return prev;
        return [inserted, ...prev];
      });
      setTotalCount((prev) => prev + 1);
      setName('');
      setMessage('');
      setCooldown(COMMENT_COOLDOWN_SECONDS);
    } catch (err) {
      setErrorMsg(formatFriendlySupabaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    const previousList = comments;
    const previousTotal = totalCount;

    // Optimistic removal
    setDeleteTarget(null);
    setComments((prev) => prev.filter((c) => c.id !== target.id));
    setTotalCount((prev) => Math.max(0, prev - 1));
    setToastMsg('');

    try {
      if (!liveMode) {
        const updated = loadDemoComments().filter((c) => c.id !== target.id);
        saveDemoComments(updated);
        return;
      }

      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase.from('comments').delete().eq('id', target.id);
      if (error) throw error;
    } catch (err) {
      // Rollback on error
      setComments(previousList);
      setTotalCount(previousTotal);
      setToastMsg(`Gagal menghapus: ${formatFriendlySupabaseError(err)}`);
    }
  };

  const handleToggleApprove = async (comment: GuestbookComment) => {
    if (!isAdmin) return;
    const nextApproved = !comment.approved;
    const previousList = comments;

    setComments((prev) =>
      prev.map((c) => (c.id === comment.id ? { ...c, approved: nextApproved } : c))
    );

    try {
      if (!liveMode) {
        const updated = loadDemoComments().map((c) =>
          c.id === comment.id ? { ...c, approved: nextApproved } : c
        );
        saveDemoComments(updated);
        return;
      }

      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from('comments')
        .update({ approved: nextApproved })
        .eq('id', comment.id);
      if (error) throw error;
    } catch (err) {
      setComments(previousList);
      setToastMsg(`Gagal memperbarui: ${formatFriendlySupabaseError(err)}`);
    }
  };

  const hasMore = comments.length < totalCount;

  return (
    <div id="guestbook" className="mt-14 border-t border-[var(--border)] pt-12">
      {/* Guestbook Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            BUKU TAMU
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h3 className="font-display text-2xl font-bold text-[var(--text)]">
              Komentar Pengunjung
            </h3>
            {isAdmin && (
              <span
                data-testid="guestbook-admin-badge"
                className="inline-flex items-center gap-1.5 border border-[var(--amber)]/50 bg-[var(--amber)]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--amber)]"
              >
                <Shield className="h-3 w-3" aria-hidden="true" />
                <span>MODE ADMIN</span>
              </span>
            )}
          </div>
        </div>

        <p className="font-mono text-xs text-[var(--muted)] tabular-nums">
          {totalCount} KOMENTAR
        </p>
      </div>

      {/* Honest Demo Mode Banner */}
      {!liveMode && (
        <div
          data-testid="guestbook-demo-banner"
          className="mb-6 border border-[var(--accent)]/35 bg-[var(--surface)] px-4 py-3 font-mono text-xs text-[var(--muted)]"
        >
          <span className="font-semibold text-[var(--accent)]">MODE DEMO:</span> Komentar hanya
          tersimpan di browser ini. Tambahkan{' '}
          <code className="text-[var(--text)]">VITE_SUPABASE_URL</code> dan{' '}
          <code className="text-[var(--text)]">VITE_SUPABASE_ANON_KEY</code> untuk mengaktifkan komentar
          langsung antarpengunjung &amp; moderasi RLS.
        </div>
      )}

      {/* Rollback / Action Toast */}
      {toastMsg && (
        <div
          role="alert"
          className="mb-5 flex items-center justify-between gap-3 border border-[var(--danger)]/50 bg-[var(--danger)]/10 px-4 py-3 font-mono text-xs text-[var(--danger)]"
        >
          <span>{toastMsg}</span>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => setToastMsg('')}
            className="text-[var(--text)] hover:text-[var(--danger)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Comment Submission Form */}
        <div className="lg:col-span-5">
          <form
            noValidate
            onSubmit={handlePostComment}
            className="clip-chamfer-md space-y-4 border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                Tinggalkan Pesan
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {liveMode ? 'TERHUBUNG' : 'DEMO LOKAL'}
              </span>
            </div>

            {/* Honeypot Field (hidden from humans) */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="guestbook-company-site">Situs Perusahaan</label>
              <input
                id="guestbook-company-site"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="guestbook-name"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Nama
                </label>
                <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                  {name.length}/{COMMENT_MAX_NAME}
                </span>
              </div>
              <input
                id="guestbook-name"
                type="text"
                maxLength={COMMENT_MAX_NAME}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Nama atau panggilan Anda"
                className="h-11 w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.name && (
                <p role="alert" className="mt-1 font-mono text-xs text-[var(--danger)]">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="guestbook-message"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  Komentar
                </label>
                <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                  {message.length}/{COMMENT_MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="guestbook-message"
                rows={4}
                maxLength={COMMENT_MAX_MESSAGE}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                }}
                placeholder="Masukan tentang proyek, dashboard, atau keahlian..."
                className="w-full border border-[var(--border)] bg-[var(--bg)] p-3.5 font-sans text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.message && (
                <p role="alert" className="mt-1 font-mono text-xs text-[var(--danger)]">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {liveMode && turnstileKey && (
              <div ref={turnstileContainerRef} className="pt-1" />
            )}

            <button
              type="submit"
              disabled={submitting || cooldown > 0}
              className="clip-chamfer-sm inline-flex h-11 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white dark:text-[#0A0F1C] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Mengirim...</span>
                </>
              ) : cooldown > 0 ? (
                <>
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Tunggu {cooldown} dtk</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Kirim Komentar</span>
                </>
              )}
            </button>

            <p className="font-mono text-[11px] leading-relaxed text-[var(--muted)]">
              Komentar Anda hanya bisa dihapus dari browser ini.
            </p>
          </form>
        </div>

        {/* Comments Feed */}
        <div className="space-y-4 lg:col-span-7">
          {errorMsg && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 border border-[var(--danger)]/50 bg-[var(--danger)]/10 p-4 font-mono text-xs text-[var(--danger)]"
            >
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </span>
              <button
                type="button"
                onClick={() => void fetchComments(0, false)}
                className="inline-flex h-8 items-center gap-1.5 border border-[var(--danger)] px-3 text-xs uppercase hover:bg-[var(--danger)] hover:text-white"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          )}

          {loading ? (
            <div className="space-y-3" role="status" aria-label="Memuat komentar">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="animate-pulse border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 bg-[var(--surface-2)]" />
                    <div className="h-3.5 w-36 bg-[var(--surface-2)]" />
                  </div>
                  <div className="mt-3 h-3 w-full bg-[var(--surface-2)]" />
                  <div className="mt-2 h-3 w-2/3 bg-[var(--surface-2)]" />
                </div>
              ))}
            </div>
          ) : comments.length === 0 ? (
            <div className="border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
              <p className="font-mono text-sm text-[var(--muted)]">
                Belum ada komentar. Jadilah yang pertama memberi komentar.
              </p>
            </div>
          ) : (
            <ul className="space-y-3" data-testid="guestbook-comment-list">
              {comments.map((comment) => {
                const isOwn = Boolean(currentUserId && comment.user_id === currentUserId);
                const canDelete = isAdmin || isOwn;
                const tone = getAvatarTone(comment.name);

                return (
                  <li
                    key={comment.id}
                    data-testid="guestbook-comment-item"
                    className={`border bg-[var(--surface)] p-4 sm:p-5 transition-colors ${
                      !comment.approved
                        ? 'border-[var(--amber)]/50 opacity-80'
                        : 'border-[var(--border)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border font-mono text-xs font-bold ${tone.bg} ${tone.text} ${tone.border}`}
                        >
                          {getInitials(comment.name)}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate font-mono text-sm font-semibold text-[var(--text)]">
                              {comment.name}
                            </span>

                            {isOwn && (
                              <span
                                data-testid="comment-you-badge"
                                className="border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]"
                              >
                                ANDA
                              </span>
                            )}

                            {isAdmin && !comment.approved && (
                              <span className="border border-[var(--amber)]/45 bg-[var(--amber)]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--amber)]">
                                TERSEMBUNYI
                              </span>
                            )}
                          </div>

                          <time
                            dateTime={comment.created_at}
                            className="block font-mono text-[11px] text-[var(--muted)]"
                          >
                            {formatRelativeTime(comment.created_at)}
                          </time>
                        </div>
                      </div>

                      {/* Moderation / Own-Comment Actions */}
                      <div className="flex shrink-0 items-center gap-1.5">
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => void handleToggleApprove(comment)}
                            aria-label={
                              comment.approved
                                ? `Sembunyikan komentar dari ${comment.name}`
                                : `Tampilkan komentar dari ${comment.name}`
                            }
                            title={comment.approved ? 'Sembunyikan komentar' : 'Tampilkan komentar'}
                            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
                          >
                            {comment.approved ? (
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        )}

                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(comment)}
                            aria-label={`Hapus komentar dari ${comment.name}`}
                            title="Hapus komentar"
                            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors hover:border-[var(--danger)] hover:text-[var(--danger)]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 pl-12 font-sans text-sm leading-relaxed whitespace-pre-line break-words text-[var(--text)]">
                      {comment.message}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          {hasMore && !loading && (
            <div className="pt-2">
              <button
                type="button"
                disabled={loadingMore}
                onClick={() => void fetchComments(page + 1, true)}
                className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
              >
                {loadingMore ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Memuat...</span>
                  </>
                ) : (
                  <span>Muat Lainnya ({totalCount - comments.length} tersisa)</span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-comment-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1C]/80 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div
            ref={deleteDialogRef}
            className="clip-chamfer-md w-full max-w-md border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <h4
              id="delete-comment-title"
              className="font-display text-lg font-bold text-[var(--text)]"
            >
              Hapus Komentar?
            </h4>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--muted)]">
              Tindakan ini akan menghapus permanen komentar dari{' '}
              <span className="font-semibold text-[var(--text)]">{deleteTarget.name}</span>.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                ref={deleteCancelRef}
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="inline-flex h-10 items-center border border-[var(--border)] bg-[var(--surface-2)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text)] hover:border-[var(--accent)]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                className="inline-flex h-10 items-center bg-[var(--danger)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white hover:brightness-110"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}