import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Intensidade do deslocamento (px). Positivo = move para cima ao descer. */
  amount?: number;
}

/**
 * Parallax discreto: desloca o elemento em Y conforme o scroll,
 * usando apenas `transform` (yPercent) e `scrub` para fluidez total.
 */
export function Parallax({ children, className, amount = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      gsap.fromTo(
        ref.current,
        { y: amount },
        {
          y: -amount,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
