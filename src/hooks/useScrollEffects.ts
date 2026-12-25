import { useEffect, useState } from 'react';

export type ScrollDirection = 'down' | 'up';

export interface ScrollState {
  scrollY: number;
  progress: number; // 0 to 1
  direction: ScrollDirection;
  isScrolled: boolean;
}

export function useScrollEffects(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    progress: 0,
    direction: 'down',
    isScrolled: false,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId: number | null = null;
    let currentDirection: ScrollDirection = 'down';

    const update = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (Math.abs(y - lastY) > 2) {
        currentDirection = y > lastY ? 'down' : 'up';
        lastY = y;
      }

      setState({
        scrollY: y,
        progress,
        direction: currentDirection,
        isScrolled: y > 24,
      });
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return state;
}
