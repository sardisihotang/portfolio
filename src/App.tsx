import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { Footer } from './components/Footer';
import { GlobalBackground3D } from './components/GlobalBackground3D';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import type { DetailModalPayload } from './components/DetailModal';
import type { LightboxPayload } from './components/LightboxModal';
import { profile } from './data/profile';
import type { TabId } from './data/types';
import { loadDemoAdminFlag } from './utils/guestbookLogic';
import { advanceKonamiBuffer } from './utils/portfolioLogic';
import { getSupabaseClient, isSupabaseConfigured } from './utils/supabaseClient';
import { formatTabTitle, isKnownTab, parseTabFromHash } from './utils/tabRouting';

// Tab and modal components lazy loaded per tab to optimize initial bundle and mobile LCP
const AboutSection = lazy(() => import('./components/AboutSection').then((m) => ({ default: m.AboutSection })));
const SkillsSection = lazy(() => import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection })));
const ProjectsSection = lazy(() => import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection })));
const CertificatesSection = lazy(() =>
  import('./components/CertificatesSection').then((m) => ({ default: m.CertificatesSection }))
);
const ContactSection = lazy(() => import('./components/ContactSection').then((m) => ({ default: m.ContactSection })));
const DetailModal = lazy(() => import('./components/DetailModal').then((m) => ({ default: m.DetailModal })));
const LightboxModal = lazy(() => import('./components/LightboxModal').then((m) => ({ default: m.LightboxModal })));
const AdminModal = lazy(() => import('./components/AdminModal').then((m) => ({ default: m.AdminModal })));

type ThemeMode = 'dark' | 'light';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'dark';
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window !== 'undefined') {
      return parseTabFromHash(window.location.hash);
    }
    return 'home';
  });

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [detailItem, setDetailItem] = useState<DetailModalPayload | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    isSupabaseConfigured() ? false : loadDemoAdminFlag()
  );
  const [adminSessionTick, setAdminSessionTick] = useState(0);
  const [unknownHashNotice, setUnknownHashNotice] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const raw = window.location.hash;
      if (raw && !isKnownTab(raw)) {
        return raw;
      }
    }
    return null;
  });

  const [konamiActive, setKonamiActive] = useState(false);
  const konamiBufferRef = useRef<string[]>([]);

  // Sync theme class, localStorage, and theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore restricted storage
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0F1C' : '#F5F8FF');
    }
  }, [theme]);

  // Sync document.title with active tab
  useEffect(() => {
    document.title = formatTabTitle(activeTab, profile.name);
  }, [activeTab]);

  // Ensure initial URL hash matches active tab without adding extra history entry
  useEffect(() => {
    const rawHash = window.location.hash;
    if (rawHash && !isKnownTab(rawHash)) {
      setUnknownHashNotice(rawHash);
      window.history.replaceState(null, '', '#home');
    } else {
      const targetHash = `#${activeTab}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen to browser Back/Forward (popstate) & direct hash changes
  useEffect(() => {
    const syncFromLocation = () => {
      const currentHash = window.location.hash;
      if (currentHash && !isKnownTab(currentHash)) {
        setUnknownHashNotice(currentHash);
        setActiveTab('home');
        window.history.replaceState(null, '', '#home');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      setUnknownHashNotice(null);
      const next = parseTabFromHash(currentHash);
      setActiveTab(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Check persisted Supabase admin session only if an auth token exists in localStorage
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let hasStoredSession = false;
    try {
      hasStoredSession = Object.keys(localStorage).some(
        (k) => k.startsWith('sb-') && k.endsWith('-auth-token')
      );
    } catch {
      hasStoredSession = false;
    }
    if (!hasStoredSession) return;

    void (async () => {
      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const { data } = await supabase.rpc('is_admin');
      if (data === true) {
        setIsAdmin(true);
        setAdminSessionTick((t) => t + 1);
      }
    })();
  }, []);

  // Konami code listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      const { nextBuffer, matched } = advanceKonamiBuffer(konamiBufferRef.current, e.key);
      konamiBufferRef.current = nextBuffer;
      if (matched) {
        setKonamiActive((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectTab = useCallback(
    (nextTab: TabId) => {
      if (nextTab === activeTab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const nextHash = `#${nextTab}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      setActiveTab(nextTab);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeTab]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleAdminChanged = useCallback((next: boolean) => {
    setIsAdmin(next);
    setAdminSessionTick((t) => t + 1);
  }, []);

  return (
    <div
      className={`relative min-h-screen text-[var(--text)] ${
        konamiActive ? 'konami-active' : ''
      }`}
    >
      {/* Interactive Global 3D Background Canvas (or Static Fallback) */}
      <GlobalBackground3D theme={theme} activeTab={activeTab} />

      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-white dark:focus:text-[#0A0F1C]"
      >
        Skip to main content
      </a>

      {/* Konami Overdrive Notification */}
      {konamiActive && (
        <div
          role="status"
          className="fixed right-4 bottom-16 z-50 flex items-center gap-3 border border-[var(--amber)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--amber)] shadow-lg lg:bottom-4"
        >
          <span>KONAMI OVERDRIVE ACTIVE</span>
          <button
            type="button"
            aria-label="Disable Konami glitch mode"
            onClick={() => setKonamiActive(false)}
            className="text-[var(--text)] hover:text-[var(--accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Terminal 404 Unknown Hash Route Fallback */}
      {unknownHashNotice && (
        <div
          role="alert"
          className="clip-chamfer-sm fixed right-4 bottom-28 z-50 flex max-w-sm items-center justify-between gap-3 border border-[var(--danger)] bg-[var(--surface)] p-3.5 font-mono text-xs shadow-2xl lg:bottom-4"
        >
          <div className="flex items-start gap-2 text-[var(--text)]">
            <span className="font-bold text-[var(--danger)]">[ERR 404]</span>
            <span>
              Route <code className="text-[var(--accent)]">{unknownHashNotice}</code> not found. Fallback to #home active.
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss route error notification"
            onClick={() => setUnknownHashNotice(null)}
            className="text-[var(--muted)] hover:text-[var(--danger)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Foreground App Shell */}
      <div className="relative z-10 flex min-h-screen flex-col pb-[52px] lg:pb-0">
        <Navbar
          activeTab={activeTab}
          onSelectTab={selectTab}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, filter: 'blur(2px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, filter: 'blur(2px)' }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-label="Loading tab content"
                    className="flex min-h-[50vh] items-center justify-center font-mono text-xs text-[var(--muted)]"
                  >
                    <span>&gt; LOADING_TAB_CONTENT...</span>
                  </div>
                }
              >
                {activeTab === 'home' && <HeroSection onSelectTab={selectTab} />}
                {activeTab === 'about' && <AboutSection />}
                {activeTab === 'skills' && <SkillsSection />}
                {activeTab === 'projects' && <ProjectsSection onOpenDetail={setDetailItem} />}
                {activeTab === 'certificates' && (
                  <CertificatesSection
                    onOpenDetail={setDetailItem}
                    onOpenLightbox={setLightboxItem}
                  />
                )}
                {activeTab === 'contact' && (
                  <ContactSection isAdmin={isAdmin} adminSessionTick={adminSessionTick} />
                )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          konamiActive={konamiActive}
          onToggleKonami={() => setKonamiActive((prev) => !prev)}
          isAdmin={isAdmin}
          onOpenAdminModal={() => setAdminModalOpen(true)}
        />
      </div>

      <Suspense fallback={null}>
        <DetailModal item={detailItem} onClose={() => setDetailItem(null)} />
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
        <AdminModal
          open={adminModalOpen}
          isAdmin={isAdmin}
          onClose={() => setAdminModalOpen(false)}
          onAdminChanged={handleAdminChanged}
        />
      </Suspense>
    </div>
  );
}
