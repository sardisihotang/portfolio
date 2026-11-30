import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { ScanLine } from 'lucide-react';
import { profile } from '../data/profile';
import { ResilientImage } from './ResilientImage';

function applyElasticLimit(offset: number, limit: number): number {
  const abs = Math.abs(offset);
  if (abs <= limit) return offset;
  const excess = abs - limit;
  const damped = limit + excess * 0.28;
  return Math.sign(offset) * Math.min(damped, limit + 45);
}

export function LanyardBadge() {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [glint, setGlint] = useState({ x: 50, y: 35, active: false });
  const scanTimerRef = useRef<number | null>(null);
  const dragOriginRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Rotate slightly proportional to horizontal pull
  const rotate = useTransform(dragX, [-160, 0, 160], [-14, 0, 14]);

  // Dynamic SVG lanyard strap line from anchor (160, 10) to badge grommet (160 + dragX, 46 + dragY)
  const strapEndX = useTransform(dragX, (v) => 160 + v * 0.92);
  const strapEndY = useTransform(dragY, (v) => Math.max(12, 46 + v * 0.92));

  // Scale drop shadow subtly based on pull distance
  const shadowBlur = useTransform([dragX, dragY], ([lx, ly]: number[]) => {
    const dist = Math.min(180, Math.hypot(lx, ly));
    return Math.round(24 + dist * 0.25);
  });
  const shadowOffsetY = useTransform(dragY, (v) => Math.round(14 + Math.max(0, v) * 0.14));
  const boxShadow = useMotionTemplate`0px ${shadowOffsetY}px ${shadowBlur}px rgba(10, 15, 28, 0.36)`;

  useEffect(() => {
    return () => {
      if (scanTimerRef.current !== null) {
        window.clearTimeout(scanTimerRef.current);
      }
    };
  }, []);

  const releaseSpring = () => {
    const wasMoved = dragOriginRef.current?.moved ?? false;
    dragOriginRef.current = null;
    setIsDragging(false);

    animate(dragX, 0, { type: 'spring', stiffness: 280, damping: 13, mass: 0.9 });
    animate(dragY, 0, { type: 'spring', stiffness: 280, damping: 13, mass: 0.9 });

    if (wasMoved) {
      setScanComplete(true);
      if (scanTimerRef.current !== null) {
        window.clearTimeout(scanTimerRef.current);
      }
      scanTimerRef.current = window.setTimeout(() => {
        setScanComplete(false);
      }, 1800);
    }
  };

  useEffect(() => {
    if (!isDragging) return;

    const onWindowPointerMove = (e: PointerEvent) => {
      if (!dragOriginRef.current) return;
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;

      if (!dragOriginRef.current.moved && Math.hypot(dx, dy) > 4) {
        dragOriginRef.current.moved = true;
        setHasDragged(true);
        setScanComplete(false);
      }

      dragX.set(applyElasticLimit(dx, 130));
      dragY.set(applyElasticLimit(dy, 120));
    };

    const onWindowPointerUp = () => {
      releaseSpring();
    };

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
    };
  }, [isDragging, dragX, dragY]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.button > 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragOriginRef.current = {
      x: e.clientX - dragX.get(),
      y: e.clientY - dragY.get(),
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setGlint({ x: px, y: py, active: true });
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center pt-12 pb-4 select-none">
      {/* Top Anchor Plate */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
      >
        <div className="h-3 w-12 border border-[var(--border)] bg-[var(--surface-2)]" />
        <div className="h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg)]" />
      </div>

      {/* Dynamic SVG Lanyard Strap */}
      {!prefersReducedMotion ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 220"
          className="pointer-events-none absolute top-0 left-1/2 z-10 h-[220px] w-[320px] -translate-x-1/2 overflow-visible"
        >
          <motion.line
            x1={160}
            y1={10}
            x2={strapEndX}
            y2={strapEndY}
            stroke="var(--accent)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeOpacity={0.32}
          />
          <motion.line
            x1={160}
            y1={10}
            x2={strapEndX}
            y2={strapEndY}
            stroke="var(--accent)"
            strokeWidth={2}
            strokeDasharray="4 4"
          />
        </svg>
      ) : (
        <div
          aria-hidden="true"
          className="absolute top-4 left-1/2 h-9 w-1.5 -translate-x-1/2 bg-[var(--accent)]/60"
        />
      )}

      {/* Draggable Lanyard Card (Static fallback under prefers-reduced-motion) */}
      <motion.div
        data-testid="lanyard-badge"
        aria-label="Interactive operator lanyard badge"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setGlint((prev) => ({ ...prev, active: false }))}
        whileHover={prefersReducedMotion ? { y: -3 } : undefined}
        animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: dragX,
                y: dragY,
                rotate,
                boxShadow,
              }
        }
        className={`clip-chamfer-md relative z-20 w-full border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors ${
          prefersReducedMotion ? 'cursor-default' : 'cursor-grab touch-none active:cursor-grabbing'
        }`}
      >
        <div className="glitch-once relative">
          {/* Holographic Foil Glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: glint.active ? 0.5 : 0.16,
              background: `radial-gradient(circle at ${glint.x}% ${glint.y}%, rgba(140, 200, 255, 0.28), rgba(139, 124, 255, 0.1) 42%, transparent 72%)`,
            }}
          />

          {/* Top Lanyard Slot Cutout */}
          <div className="relative z-10 mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] tabular-nums">
              ID // {profile.idCard.idNumber}
            </span>
            <div
              aria-hidden="true"
              className="h-2.5 w-11 rounded-full border border-[var(--border)] bg-[var(--bg)]"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
              JKT-ID
            </span>
          </div>

          {/* Portrait Frame with Corner Brackets */}
          <div className="clip-chamfer-sm relative z-10 aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface-2)]">
            <ResilientImage
              src={profile.portraitImage}
              alt={profile.portraitAlt}
              draggable={false}
              className="pointer-events-none h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/80 via-transparent to-transparent"
            />

            {/* HUD Corner Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-[var(--accent)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-[var(--accent)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-[var(--accent)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r-2 border-b-2 border-[var(--accent)]"
            />

            {/* Bottom Portrait HUD Overlay */}
            <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#E6ECFA]">
              <span>{profile.monogram}</span>
              <span className="text-[#8CC8FF]">{profile.idCard.indicatorLabel}</span>
            </div>
          </div>

          {/* Footer Strip + Drag / Scan Complete Indicator */}
          <div className="relative z-10 mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 font-mono text-[11px]">
            <span className="truncate text-[var(--muted)]">{profile.role}</span>

            {!prefersReducedMotion && (
              <span
                data-testid="lanyard-status"
                className={`inline-flex shrink-0 items-center gap-1 uppercase tracking-[0.1em] transition-opacity duration-300 ${
                  scanComplete
                    ? 'text-[var(--success)] opacity-100'
                    : hasDragged
                      ? 'opacity-0'
                      : 'text-[var(--accent)] opacity-100'
                }`}
              >
                <ScanLine className="h-3 w-3" aria-hidden="true" />
                <span>{scanComplete ? 'SCAN COMPLETE' : 'DRAG ME'}</span>
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
