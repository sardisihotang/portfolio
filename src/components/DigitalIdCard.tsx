import { useEffect, useState } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { certificates } from '../data/certificates';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { ResilientImage } from './ResilientImage';

function useCountUp(target: number, durationMs = 700): number {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs, prefersReducedMotion]);

  return value;
}

export function DigitalIdCard() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const projectCount = useCountUp(projects.length);
  const certificateCount = useCountUp(certificates.length);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    setIsTouchDevice(coarse);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isTouchDevice || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * 14).toFixed(2)),
      ry: Number(((px - 0.5) * 16).toFixed(2)),
      mx: Number((px * 100).toFixed(1)),
      my: Number((py * 100).toFixed(1)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.touches.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.touches[0].clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.touches[0].clientY - rect.top) / rect.height));
    setTilt({
      rx: Number(((0.5 - py) * 7).toFixed(2)),
      ry: Number(((px - 0.5) * 7).toFixed(2)),
      mx: Number((px * 100).toFixed(1)),
      my: Number((py * 100).toFixed(1)),
      active: true,
    });
  };

  return (
    <div
      data-testid="digital-id-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handlePointerLeave}
      className="mx-auto w-full max-w-[440px] select-none"
      style={{ perspective: '1000px' }}
    >
      <div
        className={!prefersReducedMotion && !tilt.active ? 'animate-card-float' : ''}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.active
            ? 'transform 90ms linear'
            : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="clip-chamfer-lg relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_18px_48px_rgba(15,23,42,0.12)] dark:shadow-[0_22px_64px_rgba(0,0,0,0.65)] sm:p-6">
          {/* Holographic Foil Sheen Tracking Cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: tilt.active ? 0.55 : 0.22,
              background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(140, 200, 255, 0.24), rgba(139, 124, 255, 0.1) 40%, transparent 72%)`,
            }}
          />

          {/* Top Bar: ID Number + Status Indicator */}
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] tabular-nums">
              ID · <span className="text-[var(--text)]">{profile.idCard.idNumber}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 border border-[var(--success)]/40 bg-[var(--success)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--success)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
              <span>{profile.idCard.indicatorLabel}</span>
            </div>
          </div>

          {/* Identity Block: Photo + Name + Role + Status */}
          <div className="relative z-10 mt-5 flex items-start gap-4">
            <div className="clip-chamfer-sm h-24 w-20 shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] sm:h-28 sm:w-24">
              <ResilientImage
                src={profile.portraitImage}
                alt={profile.portraitAlt}
                eager
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {profile.idCard.department}
              </p>
              <h2 className="font-display text-xl font-bold leading-tight text-[var(--text)] sm:text-2xl">
                {profile.name}
              </h2>
              <p className="font-sans text-xs font-medium leading-snug text-[var(--muted)] sm:text-sm">
                {profile.role}
              </p>
              <p className="pt-1 font-mono text-[11px] text-[var(--amber)]">
                {profile.idCard.statusText}
              </p>
            </div>
          </div>

          {/* Location Row */}
          <div className="relative z-10 mt-5 flex items-center justify-between gap-2 border-y border-[var(--border)] py-2.5 font-mono text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--text)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{profile.locationLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--secondary)]" aria-hidden="true" />
              <span>VERIFIED</span>
            </span>
          </div>

          {/* Auto-Computed Counts with Count-Up */}
          <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
            <div className="border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Projects
              </p>
              <p
                data-testid="id-card-project-count"
                className="mt-0.5 font-display text-2xl font-bold text-[var(--accent)] tabular-nums"
              >
                {projectCount}
              </p>
            </div>
            <div className="border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Certificates
              </p>
              <p
                data-testid="id-card-cert-count"
                className="mt-0.5 font-display text-2xl font-bold text-[var(--secondary)] tabular-nums"
              >
                {certificateCount}
              </p>
            </div>
          </div>

          {/* HUD Barcode / QR Strip */}
          <div className="relative z-10 mt-4 flex items-center justify-between gap-3 pt-1">
            <svg
              viewBox="0 0 180 22"
              className="h-5 w-44 text-[var(--muted)]"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="2" width="3" height="18" />
              <rect x="6" y="2" width="1" height="18" />
              <rect x="10" y="2" width="4" height="18" />
              <rect x="18" y="2" width="2" height="18" />
              <rect x="23" y="2" width="1" height="18" />
              <rect x="28" y="2" width="5" height="18" />
              <rect x="36" y="2" width="2" height="18" />
              <rect x="42" y="2" width="1" height="18" />
              <rect x="47" y="2" width="3" height="18" />
              <rect x="54" y="2" width="4" height="18" />
              <rect x="62" y="2" width="1" height="18" />
              <rect x="66" y="2" width="2" height="18" />
              <rect x="72" y="2" width="5" height="18" />
              <rect x="81" y="2" width="2" height="18" />
              <rect x="87" y="2" width="1" height="18" />
              <rect x="92" y="2" width="4" height="18" />
              <rect x="100" y="2" width="2" height="18" />
              <rect x="106" y="2" width="3" height="18" />
              <rect x="113" y="2" width="1" height="18" />
              <rect x="118" y="2" width="5" height="18" />
              <rect x="127" y="2" width="2" height="18" />
              <rect x="133" y="2" width="3" height="18" />
              <rect x="140" y="2" width="1" height="18" />
              <rect x="145" y="2" width="4" height="18" />
              <rect x="153" y="2" width="2" height="18" />
              <rect x="159" y="2" width="3" height="18" />
              <rect x="166" y="2" width="1" height="18" />
              <rect x="171" y="2" width="4" height="18" />
            </svg>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] tabular-nums">
              {profile.coordinates}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
