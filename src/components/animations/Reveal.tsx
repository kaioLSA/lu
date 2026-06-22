import { useRef, type ElementType, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';

interface RevealProps {
  children: ReactNode;
  /** Elemento HTML a ser renderizado (default: div). */
  as?: ElementType;
  className?: string;
  /** Deslocamento vertical inicial em px. */
  y?: number;
  /** Opacidade inicial. */
  from?: number;
  /** Liga o progresso da animação ao scroll (reversível). */
  scrub?: boolean;
  start?: string;
  end?: string;
  /** Atraso (apenas quando scrub = false). */
  delay?: number;
}

/**
 * Revela um elemento ao entrar na viewport.
 * Por padrão usa `scrub` para sincronizar com o scroll — a animação
 * avança ao descer e retrocede ao subir, sempre via transform/opacity.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  y = 48,
  from = 0,
  scrub = true,
  start = 'top 88%',
  end = 'top 58%',
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      gsap.fromTo(
        ref.current,
        { autoAlpha: from, y, force3D: true },
        {
          autoAlpha: 1,
          y: 0,
          duration: scrub ? undefined : 1,
          delay: scrub ? 0 : delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start,
            end: scrub ? end : 'bottom top',
            scrub: scrub ? 1 : false,
            toggleActions: scrub ? undefined : 'play none none reverse',
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
