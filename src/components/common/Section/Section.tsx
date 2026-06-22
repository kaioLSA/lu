import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Section.module.css';

interface SectionProps {
  children: ReactNode;
  id?: string;
  variant?: 'light' | 'alt' | 'dark';
  className?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
}

export function Section({
  children,
  id,
  variant = 'light',
  className,
  ...aria
}: SectionProps) {
  return (
    <section id={id} className={cn(styles.section, styles[variant], className)} {...aria}>
      {children}
    </section>
  );
}
