import { useRef } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import styles from './SectionDivider.module.css';

/**
 * Padrão das "ameias" (largura relativa + profundidade 0–1), inspirado no
 * separador do site original. A profundidade define até onde cada bloco desce.
 */
const TEETH = [
  { w: 11, h: 0.94 },
  { w: 5, h: 0.46 },
  { w: 7, h: 0.8 },
  { w: 4, h: 0.3 },
  { w: 9, h: 1 },
  { w: 6, h: 0.58 },
  { w: 5, h: 0.9 },
  { w: 8, h: 0.4 },
  { w: 6, h: 0.72 },
  { w: 10, h: 0.55 },
  { w: 5, h: 0.34 },
  { w: 7, h: 0.95 },
  { w: 4, h: 0.5 },
  { w: 12, h: 0.84 },
];

const AMPLITUDE = 26;
const AMPLITUDE_MOBILE = 13;

interface SectionDividerProps {
  /** Cor da seção de baixo (fundo do separador). */
  bottomColor?: string;
  /** Cor da seção de cima (os blocos / dentes). */
  topColor?: string;
}

/**
 * Separador de seções em "ameia" com movimento de ondas contínuo e fluido.
 * Cada bloco oscila em Y com um defasamento (stagger), formando uma onda que
 * percorre a faixa — animação de tempo real (60fps), suave e sem "stop motion".
 */
export function SectionDivider({
  bottomColor = 'var(--color-bg)',
  topColor = 'var(--color-charcoal)',
}: SectionDividerProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const teeth = Array.from(root.current.querySelectorAll<HTMLElement>(`.${styles.tooth}`));

      // Amplitude menor no mobile: a faixa é mais baixa, então os dentes ficam
      // mais coesos (sem "saltar" para fora) e a onda continua perceptível.
      const amp = window.matchMedia('(max-width: 991px)').matches ? AMPLITUDE_MOBILE : AMPLITUDE;

      // Onda contínua: cada bloco oscila em Y com defasamento (stagger),
      // criando uma onda que percorre a faixa de ponta a ponta.
      gsap
        .timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
        .fromTo(
          teeth,
          { y: -amp },
          { y: amp, duration: 2.6, stagger: { each: 0.16, from: 'start' } },
        );
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className={styles.divider}
      style={{ background: bottomColor }}
      aria-hidden="true"
    >
      <div className={styles.teeth}>
        {TEETH.map((tooth, index) => (
          <span
            key={index}
            className={styles.tooth}
            style={{
              flexGrow: tooth.w,
              height: `calc(var(--overhang) + ${tooth.h} * var(--divider-h))`,
              background: topColor,
            }}
          />
        ))}
      </div>
    </div>
  );
}
