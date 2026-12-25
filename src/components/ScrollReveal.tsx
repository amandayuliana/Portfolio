import { ReactNode, useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
  variant?: 'vertical' | 'scale' | 'slide-left' | 'slide-right';
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  offset = 28,
  variant = 'vertical',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef<number>(
    typeof window !== 'undefined' ? window.scrollY : 0
  );
  const [inView, setInView] = useState(false);
  const [exitDir, setExitDir] = useState<'below' | 'above'>('below');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setInView(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const currentScroll = window.scrollY;
        const scrollingDown = currentScroll >= lastScrollY.current;
        lastScrollY.current = currentScroll;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          } else {
            const rect = entry.boundingClientRect;
            if (rect.top < 0) {
              setExitDir('above');
            } else if (rect.top > 0) {
              setExitDir(scrollingDown ? 'above' : 'below');
            }
            setInView(false);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const getHiddenTransform = () => {
    if (variant === 'scale') {
      const y = exitDir === 'above' ? -offset * 0.6 : offset * 0.6;
      return `translate3d(0, ${y}px, 0) scale(0.96)`;
    }
    if (variant === 'slide-left') {
      return `translate3d(-${offset}px, 0, 0)`;
    }
    if (variant === 'slide-right') {
      return `translate3d(${offset}px, 0, 0)`;
    }
    const y = exitDir === 'above' ? -offset : offset;
    return `translate3d(0, ${y}px, 0)`;
  };

  const style = reducedMotion
    ? undefined
    : {
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0, 0, 0) scale(1)' : getHiddenTransform(),
        transition: `transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${inView ? delay : 0}ms, opacity 540ms cubic-bezier(0.16, 1, 0.3, 1) ${inView ? delay : 0}ms`,
        willChange: 'transform, opacity',
      };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
