import React, { useEffect, useRef, useState } from 'react';

interface MistRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  direction?: 'up' | 'none';
}

/**
 * Scroll-triggered Swedana Mist Reveal:
 * Elements emerge softly through warm frosted steam into sharp architectural clarity.
 */
export const MistReveal: React.FC<MistRevealProps> = ({
  children,
  delayMs = 0,
  className = '',
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'opacity-100 translate-y-0 blur-0'
          : `opacity-0 ${direction === 'up' ? 'translate-y-7' : 'translate-y-0'} blur-[6px]`
      } ${className}`}
    >
      {children}
    </div>
  );
};
