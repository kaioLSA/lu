import { useState, type CSSProperties } from 'react';
import { cn } from '@/utils/cn';
import styles from './LazyImage.module.css';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Proporção (ex.: '4 / 5'). Reserva espaço e evita layout shift (CLS). */
  ratio?: string;
  /** A primeira imagem visível (hero) deve carregar com prioridade. */
  priority?: boolean;
  sizes?: string;
}

/**
 * Imagem com lazy loading nativo, decode assíncrono e fade-in suave.
 * Reserva o espaço via aspect-ratio para evitar deslocamento de layout.
 */
export function LazyImage({
  src,
  alt,
  className,
  imgClassName,
  ratio,
  priority = false,
  sizes,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const style: CSSProperties = ratio ? { aspectRatio: ratio } : {};

  return (
    <div className={cn(styles.wrapper, className)} style={style}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={cn(styles.image, loaded && styles.loaded, imgClassName)}
      />
    </div>
  );
}
