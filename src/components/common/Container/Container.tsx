import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Container.module.css';

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  size?: 'default' | 'wide' | 'narrow';
  className?: string;
}

export function Container({ children, as: Tag = 'div', size = 'default', className }: ContainerProps) {
  return (
    <Tag
      className={cn(
        styles.container,
        size === 'wide' && styles.wide,
        size === 'narrow' && styles.narrow,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
