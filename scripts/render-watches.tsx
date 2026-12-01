/**
 * Génère les visuels produits des montres (SVG statiques, aiguilles sur 10 h 09)
 * à partir du composant WatchArt. Usage : npm run render:watches
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { WatchArt } from '../src/components/watch/WatchArt';
import { WATCH_RENDERS } from '../src/data/watches';

const out = 'public/images/montres';
mkdirSync(out, { recursive: true });
for (const r of WATCH_RENDERS) {
  const svg = renderToStaticMarkup(<WatchArt spec={r.spec} framing={r.framing} idPrefix="w" />);
  writeFileSync(`${out}/${r.file}.svg`, `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`);
}
console.log(`${WATCH_RENDERS.length} visuels générés dans ${out}`);
