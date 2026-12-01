import { brand } from '../data/brand';

/** Logotype typographique (à remplacer par le logo officiel du client s'il existe). */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo ${compact ? 'logo--compact' : ''}`} aria-label={brand.name}>
      <span className="logo__word">Bally</span>
      <span className="logo__rule" aria-hidden="true" />
      <span className="logo__word logo__word--light">Glamour</span>
    </span>
  );
}
