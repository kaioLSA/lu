import { useEffect } from 'react';

/**
 * Bloqueia o scroll do body enquanto `locked` for verdadeiro
 * (ex.: menu mobile aberto). Restaura o estado original ao desmontar.
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
