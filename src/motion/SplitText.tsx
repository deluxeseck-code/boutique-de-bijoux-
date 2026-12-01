import { Fragment, type CSSProperties } from 'react';

/** Découpe un texte en lettres masquées, pour des révélations typographiques. */
export function SplitChars({ text, className = '', baseDelay = 0, step = 28 }: { text: string; className?: string; baseDelay?: number; step?: number }) {
  let i = 0;
  const words = text.split(' ');
  return (
    <span className={`split ${className}`} aria-label={text} role="text">
      {words.map((word, w) => (
        <Fragment key={w}>
          <span className="split__word" aria-hidden="true">
            {[...word].map((ch) => {
              const d = baseDelay + i++ * step;
              return (
                <span className="split__mask" key={d}>
                  <span className="split__char" style={{ '--d': `${d}ms` } as CSSProperties}>
                    {ch}
                  </span>
                </span>
              );
            })}
          </span>
          {w < words.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  );
}
