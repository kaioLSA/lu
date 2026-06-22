import { useRef, type ElementType } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import styles from './AnimatedText.module.css';

interface AnimatedTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /**
   * Quando ativo, liga o progresso ao scroll (scrub). Mantido como opção,
   * porém o padrão é uma animação de tempo real, mais fluida.
   */
  scrub?: boolean;
  start?: string;
}

/**
 * Anima um texto palavra por palavra, com entrada progressiva.
 * Por padrão toca uma animação de tempo real (a 60fps) assim que o texto
 * entra na viewport — a cascata de palavras sobe suavemente, sem depender
 * da velocidade do scroll (evita a sensação de "stop motion").
 */
export function AnimatedText({
  text,
  as: Tag = 'span',
  className,
  id,
  scrub = false,
  start = 'top 82%',
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(' ');

  useGSAP(
    () => {
      if (!ref.current) return;
      const targets = ref.current.querySelectorAll(`.${styles.word}`);

      gsap.fromTo(
        targets,
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          ease: 'power3.out',
          duration: scrub ? undefined : 0.9,
          stagger: scrub ? 0.06 : 0.08,
          scrollTrigger: {
            trigger: ref.current,
            start,
            end: scrub ? 'top 55%' : undefined,
            scrub: scrub ? 1 : false,
            toggleActions: scrub ? undefined : 'play none none reverse',
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={`${styles.text} ${className ?? ''}`.trim()} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className={styles.word} aria-hidden="true">
          {word}
        </span>
      ))}
    </Tag>
  );
}
