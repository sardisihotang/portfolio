import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import type { TabId } from '../data/types';
import { detectWebGLCapabilities, type WebGLCapabilities } from '../utils/webglSupport';

const GlobalBackgroundCanvas = lazy(() => import('./GlobalBackgroundCanvas'));

interface GlobalBackground3DProps {
  theme: 'dark' | 'light';
  activeTab: TabId;
}

export function GlobalBackground3D({ theme, activeTab }: GlobalBackground3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [webgl, setWebgl] = useState<WebGLCapabilities | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [canLoad3D, setCanLoad3D] = useState(false);

  useEffect(() => {
    setWebgl(detectWebGLCapabilities());
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });

    // Defer 3D canvas mount until after initial paint, LCP, and idle
    let idleHandle: number | null = null;
    let timerHandle: number | null = null;

    const mountCanvas = () => {
      setCanLoad3D(true);
    };

    const isMob = window.innerWidth < 768;
    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        idleHandle = (window as any).requestIdleCallback(mountCanvas, {
          timeout: isMob ? 8000 : 3500,
        });
      } else {
        timerHandle = window.setTimeout(mountCanvas, isMob ? 6000 : 1500);
      }
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      if (idleHandle !== null && 'cancelIdleCallback' in window) {
        (window as any).cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        window.clearTimeout(timerHandle);
      }
    };
  }, []);

  const useFallback =
    Boolean(prefersReducedMotion) ||
    contextLost ||
    !canLoad3D ||
    (webgl !== null && !webgl.supported);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {useFallback || webgl === null ? (
        <div
          data-testid="global-bg-fallback"
          className={
            theme === 'dark'
              ? 'h-full w-full bg-[radial-gradient(ellipse_at_top_right,rgba(77,163,255,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(139,124,255,0.1),transparent_50%),#0A0F1C]'
              : 'h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(47,111,237,0.12),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(108,92,231,0.08),transparent_50%),#F5F8FF]'
          }
        />
      ) : (
        <Suspense fallback={<div className="h-full w-full bg-[var(--bg)]" />}>
          <GlobalBackgroundCanvas
            theme={theme}
            activeTab={activeTab}
            isSoftwareGl={webgl.isSoftwareGl}
            isMobile={isMobile}
            onContextLost={() => setContextLost(true)}
          />
        </Suspense>
      )}

      {/* Readability Vignette + Theme Dot-Grid/Scanline Overlay */}
      <div
        className={
          theme === 'dark'
            ? 'bg-theme-overlay absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(10,15,28,0.68)_100%)]'
            : 'bg-theme-overlay absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,248,255,0.35)_0%,rgba(245,248,255,0.72)_100%)]'
        }
      />
    </div>
  );
}
