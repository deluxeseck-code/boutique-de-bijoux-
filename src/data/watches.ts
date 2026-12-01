import { DIALS, STRAPS, type DialId, type StrapId, type WatchSpec } from '../components/watch/WatchArt';

/** Les six modèles de la collection Montres (visuels dessinés, à remplacer par les photos du client). */
export const watchModels = {
  signature: { shape: 'round', dial: 'champagne', strap: 'milanaise', indices: 'batons' },
  goree: { shape: 'rect', dial: 'noir', strap: 'cuir-noir' },
  saly: { shape: 'round', petite: true, dial: 'nacre', strap: 'jonc', indices: 'strass', seconds: false },
  teranga: { shape: 'round', dial: 'champagne', strap: 'maillons', indices: 'strass' },
  ngor: { shape: 'round', dial: 'emeraude', strap: 'milanaise', indices: 'batons' },
  saintLouis: { shape: 'round', petite: true, dial: 'rose', strap: 'cuir-caramel', indices: 'batons' },
} satisfies Record<string, WatchSpec>;

export const SIGNATURE_DIALS: DialId[] = ['champagne', 'nacre', 'noir', 'emeraude'];
export const SIGNATURE_STRAPS: StrapId[] = ['milanaise', 'cuir-caramel', 'cuir-noir'];

export const watchFile = (name: string) => `/images/montres/${name}.svg`;

const dialByLabel = (label?: string) => (Object.keys(DIALS) as DialId[]).find((k) => DIALS[k].label === label);
const strapByLabel = (label?: string) => (Object.keys(STRAPS) as StrapId[]).find((k) => STRAPS[k].label === label);

export const signatureImage = (opts: Record<string, string>) => {
  const dial = dialByLabel(opts.Cadran) ?? 'champagne';
  const strap = strapByLabel(opts.Bracelet) ?? 'milanaise';
  return watchFile(`signature-${dial}-${strap}`);
};

export const goreeImage = (opts: Record<string, string>) =>
  watchFile(strapByLabel(opts.Bracelet) === 'cuir-caramel' ? 'goree-cuir-caramel' : 'goree-cuir-noir');

/** Liste des visuels statiques générés par `npm run render:watches`. */
export const WATCH_RENDERS: { file: string; spec: WatchSpec; framing: 'product' | 'detail' }[] = [
  ...SIGNATURE_DIALS.flatMap((dial) =>
    SIGNATURE_STRAPS.map((strap) => ({ file: `signature-${dial}-${strap}`, spec: { ...watchModels.signature, dial, strap }, framing: 'product' as const })),
  ),
  { file: 'signature-detail', spec: watchModels.signature, framing: 'detail' },
  { file: 'goree-cuir-noir', spec: watchModels.goree, framing: 'product' },
  { file: 'goree-cuir-caramel', spec: { ...watchModels.goree, strap: 'cuir-caramel' }, framing: 'product' },
  { file: 'goree-detail', spec: watchModels.goree, framing: 'detail' },
  { file: 'saly', spec: watchModels.saly, framing: 'product' },
  { file: 'saly-detail', spec: watchModels.saly, framing: 'detail' },
  { file: 'teranga', spec: watchModels.teranga, framing: 'product' },
  { file: 'teranga-detail', spec: watchModels.teranga, framing: 'detail' },
  { file: 'ngor', spec: watchModels.ngor, framing: 'product' },
  { file: 'ngor-detail', spec: watchModels.ngor, framing: 'detail' },
  { file: 'saint-louis', spec: watchModels.saintLouis, framing: 'product' },
  { file: 'saint-louis-detail', spec: watchModels.saintLouis, framing: 'detail' },
];
