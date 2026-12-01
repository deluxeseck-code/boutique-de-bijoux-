import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface Props {
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: 'up' | 'fade' | 'mask';
  children: ReactNode;
  style?: CSSProperties;
}

/** Apparition progressive au défilement. Désactivée avec prefers-reduced-motion (voir CSS). */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, variant = 'up', children, style }: Props) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${className}`}
      style={{ ...style, '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
