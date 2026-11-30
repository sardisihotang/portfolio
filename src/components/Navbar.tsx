import { useEffect, useState } from 'react';
import {
  Award,
  Code2,
  Download,
  FolderGit2,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import type { TabId } from '../data/types';
import { TABS, getAdjacentTab } from '../utils/tabRouting';
import { SocialIcon } from './SocialIcons';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

function TabIcon({ id, className = 'w-4 h-4' }: { id: TabId; className?: string }) {
  switch (id) {
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'about':
      return <User className={className} aria-hidden="true" />;
    case 'skills':
      return <Code2 className={className} aria-hidden="true" />;
    case 'projects':
      return <FolderGit2 className={className} aria-hidden="true" />;
    case 'certificates':
      return <Award className={className} aria-hidden="true" />;
    case 'contact':
      return <Mail className={className} aria-hidden="true" />;
  }
}

export function Navbar({ activeTab, onSelectTab, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentId: TabId) => {
    let nextTab: TabId | null = null;
    if (e.key === 'ArrowRight') nextTab = getAdjacentTab(currentId, 'next');
    else if (e.key === 'ArrowLeft') nextTab = getAdjacentTab(currentId, 'prev');
    else if (e.key === 'Home') nextTab = getAdjacentTab(currentId, 'first');
    else if (e.key === 'End') nextTab = getAdjacentTab(currentId, 'last');

    if (nextTab) {
      e.preventDefault();
      onSelectTab(nextTab);
      const nextEl = document.getElementById(`tab-${nextTab}`);
      nextEl?.focus();
    }
  };

  const handleCvClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      const res = await fetch(profile.cvUrl, { method: 'HEAD' });
      if (!res.ok) {
        e.preventDefault();
        alert('Resume/CV document is currently being updated. Please contact sardiantosihotang2@gmail.com to request the latest version!');
      }
    } catch {
      // Allow fallback default browser handling
    }
  };

  const headerSocials = socials.filter((s) => s.id === 'github' || s.id === 'linkedin');

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-5 sm:px-6 lg:px-8">
          {/* Brand Monogram -> Switches to Home Tab */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="glitch-hover inline-flex shrink-0 items-center gap-1.5 font-display text-base font-bold tracking-wider text-[var(--text)] whitespace-nowrap sm:text-lg"
          >
            <span className="text-[var(--accent)]" aria-hidden="true">
              [
            </span>
            <span>{profile.monogram}</span>
            <span className="text-[var(--accent)]" aria-hidden="true">
              ]
            </span>
          </button>

          {/* Desktop Accessible Tablist */}
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="hidden items-center gap-5 lg:flex"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onSelectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
                  className={`relative py-2 font-mono text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-[var(--accent)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full bg-[var(--accent)] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Controls: Theme Toggle + Socials + Download CV + Mobile Drawer */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <motion.span
                key={theme}
                initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="inline-flex"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                )}
              </motion.span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex">
              {headerSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="CV_Sardianto_Sihotang.pdf"
              aria-label="Download CV"
              onClick={handleCvClick}
              className="clip-chamfer-sm inline-flex h-10 items-center gap-1.5 bg-[var(--accent)] px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white dark:text-[#0A0F1C] whitespace-nowrap shrink-0 transition-all duration-150 hover:brightness-110 sm:gap-2 sm:px-4 sm:text-xs"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Bottom Tab Bar for Mobile / Tablet (< lg) */}
      <nav
        aria-label="Mobile quick tab bar"
        className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-6 border-t border-[var(--border)] bg-[var(--surface)]/95 lg:hidden"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={`bottom-${tab.id}`}
              type="button"
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTab(tab.id)}
              className={`flex min-h-[52px] flex-col items-center justify-center gap-1 px-1 py-1.5 font-mono text-[10px] tracking-[0.04em] transition-colors ${
                isActive
                  ? 'border-t-2 border-[var(--accent)] text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              <TabIcon id={tab.id} className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-full">
                {tab.id === 'certificates' ? 'Certs' : tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] p-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <span className="font-display text-lg font-bold tracking-wider text-[var(--text)]">
                <span className="text-[var(--accent)]">[</span>
                {profile.monogram}
                <span className="text-[var(--accent)]">]</span>
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="my-auto flex flex-col gap-2">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={`drawer-${tab.id}`}
                    type="button"
                    onClick={() => {
                      onSelectTab(tab.id);
                      setMobileOpen(false);
                    }}
                    className={`flex min-h-[48px] items-center justify-between border-b border-[var(--border)] py-3 text-left font-display text-2xl font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--text)] hover:text-[var(--accent)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <TabIcon id={tab.id} className="h-5 w-5" />
                      <span>{tab.label}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                      {tab.index}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-5">
              <div className="flex items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <SocialIcon id={social.id} className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Sardianto_Sihotang.pdf"
                onClick={(e) => {
                  setMobileOpen(false);
                  handleCvClick(e);
                }}
                className="clip-chamfer-sm inline-flex h-12 items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-white dark:text-[#0A0F1C]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
