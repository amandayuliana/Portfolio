import { useEffect, useState } from 'react';

export const DESKTOP_DESIGN_WIDTH = 1280;

export interface DesktopScaleState {
  scale: number;
  viewportWidth: number;
}

function measureViewport(): DesktopScaleState {
  if (typeof window === 'undefined') {
    return { scale: 1, viewportWidth: DESKTOP_DESIGN_WIDTH };
  }
  const viewportWidth =
    document.documentElement.clientWidth ||
    window.innerWidth ||
    DESKTOP_DESIGN_WIDTH;

  if (viewportWidth >= DESKTOP_DESIGN_WIDTH) {
    return { scale: 1, viewportWidth };
  }

  // Round down slightly so 1280 * scale never exceeds viewportWidth by a sub-pixel
  const scale = Math.max(
    0.2,
    Math.floor((viewportWidth / DESKTOP_DESIGN_WIDTH) * 10000) / 10000
  );
  return { scale, viewportWidth };
}

/**
 * Keeps the exact 1280px PC/desktop layout scaled flexibly to fit any
 * viewport narrower than 1280px (phones, tablets, narrow laptops, iframes).
 * On real mobile browsers that already honor <meta name="viewport" content="width=1280">,
 * clientWidth is 1280 so scale stays 1 (no double-scaling).
 */
export function useDesktopScale(): DesktopScaleState {
  const [state, setState] = useState<DesktopScaleState>(() => measureViewport());

  useEffect(() => {
    let rafId: number | null = null;
    let timeoutId: number | null = null;

    const update = () => {
      const next = measureViewport();
      setState((prev) =>
        prev.scale === next.scale && prev.viewportWidth === next.viewportWidth
          ? prev
          : next
      );
      rafId = null;
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(update, 160);
    };

    update();
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('orientationchange', scheduleUpdate, {
      passive: true,
    });
    window.visualViewport?.addEventListener('resize', scheduleUpdate, {
      passive: true,
    });

    return () => {
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('orientationchange', scheduleUpdate);
      window.visualViewport?.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, []);

  return state;
}
