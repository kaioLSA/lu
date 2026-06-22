import { cn } from '@/utils/cn';
import { Reveal, AnimatedText } from '@/components/animations';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  variant?: 'light' | 'dark';
  /** Nível do título para semântica/acessibilidade. */
  as?: 'h2' | 'h3';
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  variant = 'light',
  as = 'h2',
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        styles.heading,
        align === 'center' && styles.center,
        variant === 'dark' && styles.dark,
      )}
    >
      {eyebrow && (
        <Reveal scrub={false} y={20}>
          <span className={cn('u-eyebrow', styles.eyebrow)}>{eyebrow}</span>
        </Reveal>
      )}
      <AnimatedText as={as} text={title} className={styles.title} id={id} />
      {subtitle && (
        <Reveal scrub={false} y={24} delay={0.1}>
          <p className={styles.subtitle}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
