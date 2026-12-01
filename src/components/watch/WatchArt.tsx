import { useEffect, useId, useRef, type ReactNode } from 'react';

/* ==========================================================================
   Montre dessinée en SVG : boîtier doré, cadran soleillé ou nacré, bracelets
   milanais, cuir, maillons ou jonc. Sert à la fois :
   - en direct (configurateur, hero), aiguilles à l'heure réelle de Dakar ;
   - en rendu statique (visuels produits générés par scripts/render-watches.tsx).
   ========================================================================== */

export type DialId = 'champagne' | 'nacre' | 'noir' | 'emeraude' | 'rose';
export type StrapId = 'milanaise' | 'cuir-caramel' | 'cuir-noir' | 'maillons' | 'jonc';
export type CaseShape = 'round' | 'rect';
export type IndexStyle = 'batons' | 'strass';
export type Framing = 'stage' | 'product' | 'detail';

export interface WatchSpec {
  shape: CaseShape;
  dial: DialId;
  strap: StrapId;
  indices?: IndexStyle;
  petite?: boolean;
  seconds?: boolean;
}

export interface WatchTime {
  h: number;
  m: number;
  s: number;
}

interface DialDef {
  label: string;
  stops: [string, string, string];
  ink: string;
  track: string;
  seconds: string;
  sunburst: boolean;
  swatch: string;
}

export const DIALS: Record<DialId, DialDef> = {
  champagne: { label: 'Champagne', stops: ['#fbf2dc', '#ead5a9', '#c6a76d'], ink: '#6a4e23', track: 'rgba(106,78,35,0.55)', seconds: '#7b2a20', sunburst: true, swatch: '#e7cf9f' },
  nacre: { label: 'Nacre', stops: ['#fffdfa', '#f2ecf1', '#d6cdd8'], ink: '#5b524c', track: 'rgba(91,82,76,0.45)', seconds: '#9a7231', sunburst: false, swatch: '#f1eaf0' },
  noir: { label: 'Noir', stops: ['#3d342e', '#1c1714', '#0a0807'], ink: '#dcc089', track: 'rgba(220,192,137,0.5)', seconds: '#e3c584', sunburst: true, swatch: '#231d19' },
  emeraude: { label: 'Émeraude', stops: ['#33806a', '#164c3d', '#06241b'], ink: '#e4ca91', track: 'rgba(228,202,145,0.55)', seconds: '#ebd29b', sunburst: true, swatch: '#1e5c4a' },
  rose: { label: 'Rose poudré', stops: ['#fce8de', '#eec7b7', '#cf9d89'], ink: '#7a4839', track: 'rgba(122,72,57,0.5)', seconds: '#7b2a20', sunburst: true, swatch: '#efc8b9' },
};

export const STRAPS: Record<StrapId, { label: string; swatch: string }> = {
  milanaise: { label: 'Maille milanaise', swatch: 'linear-gradient(135deg, #f6e2ab, #b88a44 55%, #e8cb86)' },
  'cuir-caramel': { label: 'Cuir caramel', swatch: '#a4662f' },
  'cuir-noir': { label: 'Cuir noir', swatch: '#211b17' },
  maillons: { label: 'Maillons dorés', swatch: 'linear-gradient(135deg, #f6e2ab, #b88a44 55%, #e8cb86)' },
  jonc: { label: 'Jonc doré', swatch: 'linear-gradient(135deg, #f6e2ab, #b88a44 55%, #e8cb86)' },
};

const SERIF = "'Bodoni Moda Variable', Didot, 'Bodoni 72', 'Bodoni MT', Georgia, 'Times New Roman', serif";
const SANS = "'Jost Variable', Futura, 'Century Gothic', 'Helvetica Neue', Arial, sans-serif";

/** Point sur un cercle, angle en degrés mesuré depuis midi, sens horaire. */
const pol = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)];
};
const f = (n: number) => Math.round(n * 100) / 100;

/** Angles des aiguilles pour une heure donnée. */
export function handAngles(t: WatchTime) {
  return {
    s: t.s * 6,
    m: (t.m + t.s / 60) * 6,
    h: ((t.h % 12) + t.m / 60 + t.s / 3600) * 30,
  };
}

/** Heure de Dakar (GMT toute l'année, sans heure d'été). */
export function dakarNow(): WatchTime {
  const d = new Date();
  return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() + d.getUTCMilliseconds() / 1000 };
}

const LEATHER: Record<'cuir-caramel' | 'cuir-noir', { edge: string; base: string; light: string; stitch: string }> = {
  'cuir-caramel': { edge: '#5f3513', base: '#a1622d', light: '#c48749', stitch: 'rgba(250,228,190,0.75)' },
  'cuir-noir': { edge: '#080706', base: '#26201c', light: '#3b332d', stitch: 'rgba(196,170,130,0.6)' },
};

interface Geo {
  /** demi-hauteur du boîtier (rayon pour un boîtier rond) */
  half: number;
  /** largeur du bracelet au niveau des cornes */
  strapW: number;
}

function geometry(spec: WatchSpec): Geo & { R: number; W: number; H: number } {
  if (spec.shape === 'rect') {
    const W = 176;
    const H = 228;
    return { R: 0, W, H, half: H / 2, strapW: spec.strap === 'jonc' ? 46 : W * 0.6 };
  }
  const R = spec.petite ? 104 : 150;
  return { R, W: R * 2, H: R * 2, half: R, strapW: spec.strap === 'jonc' ? R * 0.36 : R * 0.66 };
}

/* ---------- Bracelets ---------- */

function Strap({ spec, geo, p, side }: { spec: WatchSpec; geo: Geo; p: string; side: 1 | -1 }) {
  const y0 = side * (geo.half + 12);
  const y1 = side * (geo.half + 470);
  const w0 = geo.strapW;
  const w1 = spec.strap === 'jonc' ? w0 : w0 * 0.86;
  const body = `M${f(-w0 / 2)} ${f(y0)} L${f(-w1 / 2)} ${f(y1)} L${f(w1 / 2)} ${f(y1)} L${f(w0 / 2)} ${f(y0)} Z`;

  if (spec.strap === 'cuir-caramel' || spec.strap === 'cuir-noir') {
    const c = LEATHER[spec.strap];
    const inset = 6.5;
    const holes = side === -1 ? [0, 1, 2, 3] : [];
    const keeperY = side * (geo.half + 150);
    return (
      <g>
        <path d={body} fill={`url(#${p}-leather-${spec.strap})`} />
        <path d={`M${f(-w0 / 2 + inset)} ${f(y0)} L${f(-w1 / 2 + inset)} ${f(y1)}`} stroke={c.stitch} strokeWidth="1.3" strokeDasharray="6 5" />
        <path d={`M${f(w0 / 2 - inset)} ${f(y0)} L${f(w1 / 2 - inset)} ${f(y1)}`} stroke={c.stitch} strokeWidth="1.3" strokeDasharray="6 5" />
        {holes.map((k) => (
          <ellipse key={k} cx="0" cy={f(-(geo.half + 215 + k * 34))} rx="4.2" ry="4.8" fill={c.edge} opacity="0.85" />
        ))}
        {side === 1 && (
          <rect x={f(-w0 / 2 - 4)} y={f(keeperY)} width={f(w0 + 8)} height="17" rx="3" fill={`url(#${p}-leather-${spec.strap})`} stroke={c.edge} strokeOpacity="0.6" />
        )}
      </g>
    );
  }

  if (spec.strap === 'milanaise') {
    const claspY = side * (geo.half + 250);
    return (
      <g>
        <path d={body} fill={`url(#${p}-goldX)`} />
        <path d={body} fill={`url(#${p}-mesh)`} />
        <path d={body} fill="none" stroke="#6b4b1c" strokeOpacity="0.35" strokeWidth="1" />
        {side === -1 && (
          <g>
            <rect x={f(-w0 / 2 - 3)} y={f(claspY - 18)} width={f(w0 + 6)} height="36" rx="4" fill={`url(#${p}-goldX)`} stroke="#6b4b1c" strokeOpacity="0.45" />
            <rect x={f(-w0 / 2 + 8)} y={f(claspY - 4)} width={f(w0 - 16)} height="8" rx="2" fill="#7a5620" opacity="0.35" />
          </g>
        )}
      </g>
    );
  }

  if (spec.strap === 'jonc') {
    return (
      <g>
        <path d={body} fill={`url(#${p}-goldX)`} />
        <path d={`M0 ${f(y0)} L0 ${f(y1)}`} stroke="#fff6dc" strokeOpacity="0.75" strokeWidth="2" />
        <path d={`M${f(-w0 * 0.28)} ${f(y0)} L${f(-w0 * 0.28)} ${f(y1)}`} stroke="#fff6dc" strokeOpacity="0.25" strokeWidth="1" />
        <path d={body} fill="none" stroke="#6b4b1c" strokeOpacity="0.35" strokeWidth="1" />
      </g>
    );
  }

  // Maillons : rangées en quinconce (maillon central / maillons latéraux).
  const step = 34;
  const rows = 14;
  const center = w0 * 0.46;
  const sideW = w0 * 0.25;
  const links: ReactNode[] = [];
  for (let k = 0; k < rows; k++) {
    const yc = side * (geo.half + 10 + k * step);
    const ys = side * (geo.half + 10 + k * step + step / 2);
    const h = step - 4;
    const yC = side === 1 ? yc : yc - h;
    const yS = side === 1 ? ys : ys - h;
    links.push(<rect key={`c${k}`} x={f(-center / 2)} y={f(yC)} width={f(center)} height={h} rx="6" fill={`url(#${p}-link)`} stroke="#6b4b1c" strokeOpacity="0.45" strokeWidth="0.9" />);
    links.push(<rect key={`l${k}`} x={f(-w0 / 2)} y={f(yS)} width={f(sideW)} height={h} rx="6" fill={`url(#${p}-link)`} stroke="#6b4b1c" strokeOpacity="0.45" strokeWidth="0.9" />);
    links.push(<rect key={`r${k}`} x={f(w0 / 2 - sideW)} y={f(yS)} width={f(sideW)} height={h} rx="6" fill={`url(#${p}-link)`} stroke="#6b4b1c" strokeOpacity="0.45" strokeWidth="0.9" />);
  }
  return <g>{links}</g>;
}

/* ---------- Cornes (attaches du bracelet) ---------- */

function Lugs({ geo, p }: { geo: Geo; p: string }) {
  const lw = geo.strapW + 16;
  const top = geo.half + 26;
  const start = geo.half * 0.55;
  const d = `M${f(-lw / 2)} ${f(-start)} L${f(-lw / 2 + 2)} ${f(-top + 9)} Q${f(-lw / 2 + 2)} ${f(-top)} ${f(-lw / 2 + 11)} ${f(-top)} L${f(lw / 2 - 11)} ${f(-top)} Q${f(lw / 2 - 2)} ${f(-top)} ${f(lw / 2 - 2)} ${f(-top + 9)} L${f(lw / 2)} ${f(-start)} Z`;
  return (
    <g>
      <path d={d} fill={`url(#${p}-gold)`} stroke="#6b4b1c" strokeOpacity="0.4" />
      <path d={d} transform="scale(1 -1)" fill={`url(#${p}-goldRev)`} stroke="#6b4b1c" strokeOpacity="0.4" />
    </g>
  );
}

/* ---------- Boîtier et cadran ---------- */

function rayToRect(deg: number, a: number, b: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  const sx = Math.sin(rad);
  const cy = -Math.cos(rad);
  const t = Math.min(Math.abs(sx) > 1e-6 ? a / Math.abs(sx) : Infinity, Math.abs(cy) > 1e-6 ? b / Math.abs(cy) : Infinity);
  return [sx * t, cy * t];
}

function Dial({ spec, geo, p }: { spec: WatchSpec; geo: ReturnType<typeof geometry>; p: string }) {
  const d = DIALS[spec.dial];
  const round = spec.shape === 'round';
  const R = geo.R;
  const dialR = R * 0.835;
  const reach = round ? dialR : Math.hypot(geo.W, geo.H) / 2;
  const scale = round ? R : geo.H * 0.62; // échelle typographique

  const rays: ReactNode[] = [];
  if (d.sunburst) {
    for (let i = 0; i < 90; i++) {
      const [x0, y0] = pol(reach, i * 4);
      const [x1, y1] = pol(reach, i * 4 + 2);
      rays.push(<path key={i} d={`M0 0 L${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)} Z`} fill={i % 2 ? '#000' : '#fff'} opacity={i % 2 ? 0.035 : 0.075} />);
    }
  }

  // Graduations et index
  const marks: ReactNode[] = [];
  const indices = spec.indices ?? 'batons';
  if (round) {
    marks.push(<circle key="ring" r={f(R * 0.805)} fill="none" stroke={d.track} strokeWidth="0.6" />);
    for (let i = 0; i < 60; i++) {
      const hour = i % 5 === 0;
      const [x0, y0] = pol(R * 0.805, i * 6);
      const [x1, y1] = pol(hour ? R * 0.755 : R * 0.78, i * 6);
      marks.push(<line key={`t${i}`} x1={f(x0)} y1={f(y0)} x2={f(x1)} y2={f(y1)} stroke={d.track} strokeWidth={hour ? 1.5 : 0.85} />);
    }
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      if (indices === 'strass') {
        const big = i % 3 === 0;
        const positions = i === 0 ? [-1, 0, 1] : [0];
        positions.forEach((o) => {
          const [x, y] = pol(R * 0.675, deg);
          const r = big ? R * 0.034 : R * 0.024;
          const cx = x + o * R * 0.06;
          marks.push(
            <g key={`s${i}${o}`}>
              <circle cx={f(cx)} cy={f(y)} r={f(r + 1.4)} fill={`url(#${p}-gold)`} />
              <circle cx={f(cx)} cy={f(y)} r={f(r)} fill={`url(#${p}-strass)`} />
              <circle cx={f(cx - r * 0.35)} cy={f(y - r * 0.35)} r={f(r * 0.28)} fill="#fff" opacity="0.9" />
            </g>,
          );
        });
      } else {
        const bw = R * 0.032;
        const bh = i % 3 === 0 ? R * 0.15 : R * 0.12;
        const offsets = i === 0 ? [-R * 0.028, R * 0.028] : [0];
        offsets.forEach((o) =>
          marks.push(
            <g key={`b${i}${o}`} transform={`rotate(${deg})`}>
              <rect x={f(o - bw / 2 + 1)} y={f(-R * 0.735 + 1.5)} width={f(bw)} height={f(bh)} rx="1" fill="#000" opacity="0.22" />
              <rect x={f(o - bw / 2)} y={f(-R * 0.735)} width={f(bw)} height={f(bh)} rx="1" fill={`url(#${p}-handL)`} stroke="#5d4115" strokeOpacity="0.35" strokeWidth="0.6" />
            </g>,
          ),
        );
      }
    }
  } else {
    // Chemin de fer rectangulaire
    const a1 = geo.W / 2 - 26;
    const b1 = geo.H / 2 - 26;
    const a2 = a1 - 7;
    const b2 = b1 - 7;
    marks.push(<rect key="o" x={f(-a1)} y={f(-b1)} width={f(a1 * 2)} height={f(b1 * 2)} rx="3" fill="none" stroke={d.track} strokeWidth="0.7" />);
    marks.push(<rect key="i" x={f(-a2)} y={f(-b2)} width={f(a2 * 2)} height={f(b2 * 2)} rx="2" fill="none" stroke={d.track} strokeWidth="0.7" />);
    for (let i = 0; i < 60; i++) {
      const [x0, y0] = rayToRect(i * 6, a1, b1);
      const [x1, y1] = rayToRect(i * 6, a2, b2);
      marks.push(<line key={`t${i}`} x1={f(x0)} y1={f(y0)} x2={f(x1)} y2={f(y1)} stroke={d.track} strokeWidth={i % 5 === 0 ? 1.3 : 0.7} />);
    }
    for (let i = 0; i < 12; i++) {
      const [x, y] = rayToRect(i * 30, a2 - 6, b2 - 6);
      if (i % 3 === 0) {
        const len = 22;
        const ang = i * 30;
        marks.push(
          <g key={`b${i}`} transform={`translate(${f(x)} ${f(y)}) rotate(${ang})`}>
            <rect x="-3" y="0" width="6" height={len} rx="1" fill={`url(#${p}-handL)`} stroke="#5d4115" strokeOpacity="0.35" strokeWidth="0.6" />
          </g>,
        );
      } else {
        marks.push(<circle key={`d${i}`} cx={f(x * 0.96)} cy={f(y * 0.96)} r="2.6" fill={`url(#${p}-gold)`} />);
      }
    }
  }

  const textY = (k: number) => f(-scale * k);
  return (
    <g>
      {round ? <circle r={f(dialR)} fill={`url(#${p}-dial)`} /> : <rect x={f(-geo.W / 2 + 16)} y={f(-geo.H / 2 + 16)} width={f(geo.W - 32)} height={f(geo.H - 32)} rx="10" fill={`url(#${p}-dial)`} />}
      <g clipPath={`url(#${p}-dialClip)`}>
        {rays}
        {spec.dial === 'nacre' && (
          <g>
            <rect x="-300" y="-300" width="600" height="600" fill={`url(#${p}-nacre)`} opacity="0.75" />
            <rect x="-300" y="-300" width="600" height="600" fill={`url(#${p}-nacre2)`} opacity="0.45" />
          </g>
        )}
        <rect x="-300" y="-300" width="600" height="600" fill={`url(#${p}-vignette)`} />
      </g>
      {marks}
      <text x="0" y={textY(0.36)} textAnchor="middle" fontFamily={SERIF} fontSize={f(scale * 0.088)} fontWeight="500" letterSpacing={f(scale * 0.03)} fill={d.ink}>
        BALLY
      </text>
      <text x="0" y={textY(0.255)} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={f(scale * 0.078)} fill={d.ink}>
        Glamour
      </text>
      <text x="0" y={f(scale * 0.42)} textAnchor="middle" fontFamily={SANS} fontSize={f(scale * 0.042)} letterSpacing={f(scale * 0.03)} fill={d.ink} opacity="0.8">
        DAKAR
      </text>
    </g>
  );
}

function CaseShell({ spec, geo, p }: { spec: WatchSpec; geo: ReturnType<typeof geometry>; p: string }) {
  if (spec.shape === 'rect') {
    const { W, H } = geo;
    return (
      <g>
        <rect x={f(-W / 2)} y={f(-H / 2)} width={W} height={H} rx="24" fill={`url(#${p}-gold)`} stroke="#6b4b1c" strokeOpacity="0.5" />
        <rect x={f(-W / 2 + 5)} y={f(-H / 2 + 5)} width={W - 10} height={H - 10} rx="20" fill="none" stroke={`url(#${p}-goldRev)`} strokeWidth="7" />
        <rect x={f(-W / 2 + 11)} y={f(-H / 2 + 11)} width={W - 22} height={H - 22} rx="14" fill={`url(#${p}-rim)`} />
      </g>
    );
  }
  const R = geo.R;
  return (
    <g>
      <circle r={R} fill={`url(#${p}-gold)`} stroke="#6b4b1c" strokeOpacity="0.5" />
      <circle r={f(R * 0.955)} fill="none" stroke={`url(#${p}-goldRev)`} strokeWidth={f(R * 0.06)} />
      <circle r={f(R * 0.875)} fill={`url(#${p}-rim)`} />
    </g>
  );
}

function Crown({ spec, geo, p }: { spec: WatchSpec; geo: ReturnType<typeof geometry>; p: string }) {
  const x = spec.shape === 'rect' ? geo.W / 2 - 2 : geo.R * 0.985;
  const s = spec.shape === 'rect' ? 150 : geo.R;
  const ridges: ReactNode[] = [];
  for (let i = 0; i < 6; i++) {
    const rx = s * 0.068 + i * s * 0.013;
    ridges.push(<line key={i} x1={f(rx)} y1={f(-s * 0.092)} x2={f(rx)} y2={f(s * 0.092)} stroke="#4e3510" strokeOpacity="0.28" strokeWidth="1" />);
  }
  return (
    <g transform={`translate(${f(x)} 0)`}>
      <rect x="0" y={f(-s * 0.05)} width={f(s * 0.07)} height={f(s * 0.1)} fill={`url(#${p}-goldX)`} />
      <rect x={f(s * 0.058)} y={f(-s * 0.1)} width={f(s * 0.095)} height={f(s * 0.2)} rx={f(s * 0.028)} fill={`url(#${p}-goldX)`} stroke="#6b4b1c" strokeOpacity="0.45" />
      {ridges}
      {spec.shape === 'rect' && <circle cx={f(s * 0.17)} cy="0" r={f(s * 0.05)} fill={`url(#${p}-saphir)`} stroke="#6b4b1c" strokeOpacity="0.5" />}
    </g>
  );
}

/* ---------- Aiguilles ---------- */

function handPaths(L: number, w: number, tail: number) {
  return {
    left: `M0 ${f(-L)} L${f(-w)} ${f(-L * 0.1)} L${f(-w * 0.6)} ${f(tail)} L0 ${f(tail)} Z`,
    right: `M0 ${f(-L)} L${f(w)} ${f(-L * 0.1)} L${f(w * 0.6)} ${f(tail)} L0 ${f(tail)} Z`,
  };
}

/* ---------- Composant principal ---------- */

export interface WatchArtProps {
  spec: WatchSpec;
  framing?: Framing;
  /** « live » : aiguilles à l'heure de Dakar ; sinon heure figée (10 h 09 par défaut, comme en vitrine). */
  time?: WatchTime | 'live';
  idPrefix?: string;
  className?: string;
  title?: string;
}

const STATIC_TIME: WatchTime = { h: 10, m: 9, s: 36 };

export function WatchArt({ spec, framing = 'stage', time = STATIC_TIME, idPrefix, className, title }: WatchArtProps) {
  const rid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = idPrefix ?? `w${rid}`;
  const geo = geometry(spec);
  const d = DIALS[spec.dial];
  const round = spec.shape === 'round';
  const R = geo.R;
  const scale = round ? R : geo.H * 0.62;
  const reach = round ? R * 0.835 : Math.hypot(geo.W - 32, geo.H - 32) / 2;

  const hourRef = useRef<SVGGElement>(null);
  const minRef = useRef<SVGGElement>(null);
  const secRef = useRef<SVGGElement>(null);
  const hourSh = useRef<SVGGElement>(null);
  const minSh = useRef<SVGGElement>(null);
  const secSh = useRef<SVGGElement>(null);

  const live = time === 'live';
  const start = live ? dakarNow() : (time as WatchTime);
  const a = handAngles(start);
  const showSeconds = spec.seconds ?? round;

  useEffect(() => {
    if (!live) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let timer = 0;
    const apply = () => {
      const t = dakarNow();
      if (reduce) t.s = Math.floor(t.s);
      const g = handAngles(t);
      hourRef.current?.setAttribute('transform', `rotate(${g.h})`);
      minRef.current?.setAttribute('transform', `rotate(${g.m})`);
      secRef.current?.setAttribute('transform', `rotate(${g.s})`);
      hourSh.current?.setAttribute('transform', `translate(2.5 4) rotate(${g.h})`);
      minSh.current?.setAttribute('transform', `translate(3 5) rotate(${g.m})`);
      secSh.current?.setAttribute('transform', `translate(3.5 5.5) rotate(${g.s})`);
    };
    if (reduce) {
      apply();
      timer = window.setInterval(apply, 1000);
    } else {
      const loop = () => {
        apply();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, [live]);

  const hourL = round ? R * 0.46 : geo.H * 0.2;
  const minL = round ? R * 0.69 : geo.H * 0.3;
  const hp = handPaths(hourL, round ? R * 0.043 : 7, round ? R * 0.1 : 12);
  const mp = handPaths(minL, round ? R * 0.032 : 5.5, round ? R * 0.12 : 14);
  const secL = R * 0.76;

  const leather = (id: 'cuir-caramel' | 'cuir-noir') => {
    const c = LEATHER[id];
    return (
      <linearGradient id={`${p}-leather-${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.edge} />
        <stop offset="0.12" stopColor={c.base} />
        <stop offset="0.45" stopColor={c.light} />
        <stop offset="0.75" stopColor={c.base} />
        <stop offset="1" stopColor={c.edge} />
      </linearGradient>
    );
  };

  // Cadrage
  let viewBox = '-260 -330 520 660';
  let transform = '';
  if (framing === 'product') {
    viewBox = '0 0 800 1000';
    const k = spec.shape === 'rect' ? 1.42 : spec.petite ? 2 : 1.45;
    transform = `translate(400 505) rotate(-12) scale(${k})`;
  } else if (framing === 'detail') {
    viewBox = '0 0 800 1000';
    const k = spec.shape === 'rect' ? 2.6 : spec.petite ? 3.9 : 2.75;
    transform = `translate(400 500) rotate(-8) scale(${k})`;
  }

  const dialClip = round ? (
    <circle r={f(R * 0.835)} />
  ) : (
    <rect x={f(-geo.W / 2 + 16)} y={f(-geo.H / 2 + 16)} width={f(geo.W - 32)} height={f(geo.H - 32)} rx="10" />
  );

  const watch = (
    <g>
      <g mask={framing === 'stage' ? `url(#${p}-fade)` : undefined}>
        <Strap spec={spec} geo={geo} p={p} side={-1} />
        <Strap spec={spec} geo={geo} p={p} side={1} />
      </g>
      <Lugs geo={geo} p={p} />
      <Crown spec={spec} geo={geo} p={p} />
      <CaseShell spec={spec} geo={geo} p={p} />
      <Dial spec={spec} geo={geo} p={p} />

      {/* Ombres des aiguilles */}
      <g opacity="0.3" filter={`url(#${p}-blur)`}>
        <g ref={hourSh} transform={`translate(2.5 4) rotate(${a.h})`}>
          <path d={hp.left} fill="#000" />
          <path d={hp.right} fill="#000" />
        </g>
        <g ref={minSh} transform={`translate(3 5) rotate(${a.m})`}>
          <path d={mp.left} fill="#000" />
          <path d={mp.right} fill="#000" />
        </g>
        {showSeconds && (
          <g ref={secSh} transform={`translate(3.5 5.5) rotate(${a.s})`}>
            <line x1="0" y1={f(R * 0.17)} x2="0" y2={f(-secL)} stroke="#000" strokeWidth="2" />
          </g>
        )}
      </g>

      {/* Aiguilles */}
      <g ref={hourRef} transform={`rotate(${a.h})`}>
        <path d={hp.left} fill={`url(#${p}-handL)`} />
        <path d={hp.right} fill={`url(#${p}-handR)`} />
      </g>
      <g ref={minRef} transform={`rotate(${a.m})`}>
        <path d={mp.left} fill={`url(#${p}-handL)`} />
        <path d={mp.right} fill={`url(#${p}-handR)`} />
      </g>
      {showSeconds && (
        <g ref={secRef} transform={`rotate(${a.s})`}>
          <line x1="0" y1={f(R * 0.17)} x2="0" y2={f(-secL)} stroke={d.seconds} strokeWidth={f(Math.max(1.4, R * 0.01))} strokeLinecap="round" />
          <circle cy={f(R * 0.12)} r={f(R * 0.024)} fill={d.seconds} />
        </g>
      )}
      <circle r={f(round ? R * 0.046 : 7)} fill={`url(#${p}-gold)`} stroke="#4e3510" strokeOpacity="0.4" />
      <circle r={f(round ? R * 0.017 : 2.6)} fill={showSeconds ? d.seconds : '#5d4115'} />

      {/* Reflet du verre */}
      <g clipPath={`url(#${p}-dialClip)`}>
        <path d={`M${-scale * 1.2} ${-scale * 1.2} L${scale * 0.95} ${-scale * 1.2} Q${-scale * 0.05} ${-scale * 0.28} ${-scale * 1.2} ${scale * 0.62} Z`} fill={`url(#${p}-glass)`} />
      </g>
      {round ? (
        <path
          d={`M${f(pol(R * 0.972, 292)[0])} ${f(pol(R * 0.972, 292)[1])} A${f(R * 0.972)} ${f(R * 0.972)} 0 0 1 ${f(pol(R * 0.972, 348)[0])} ${f(pol(R * 0.972, 348)[1])}`}
          fill="none"
          stroke="#fff8e2"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path d={`M${-geo.W / 2 + 8} ${-geo.H / 2 + 40} Q${-geo.W / 2 + 8} ${-geo.H / 2 + 8} ${-geo.W / 2 + 40} ${-geo.H / 2 + 8}`} fill="none" stroke="#fff8e2" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      )}
    </g>
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${p}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2cc" />
          <stop offset="0.2" stopColor="#e7c57f" />
          <stop offset="0.45" stopColor="#ad813d" />
          <stop offset="0.6" stopColor="#f4da9b" />
          <stop offset="0.82" stopColor="#9b7131" />
          <stop offset="1" stopColor="#dcb56b" />
        </linearGradient>
        <linearGradient id={`${p}-goldRev`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff2cc" />
          <stop offset="0.25" stopColor="#d8b46c" />
          <stop offset="0.5" stopColor="#9b7131" />
          <stop offset="0.7" stopColor="#f2d796" />
          <stop offset="1" stopColor="#a67a36" />
        </linearGradient>
        <linearGradient id={`${p}-goldX`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#80591f" />
          <stop offset="0.18" stopColor="#d6b06a" />
          <stop offset="0.42" stopColor="#fbe9bd" />
          <stop offset="0.62" stopColor="#c69a52" />
          <stop offset="0.85" stopColor="#eed293" />
          <stop offset="1" stopColor="#7a5520" />
        </linearGradient>
        <linearGradient id={`${p}-link`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe8b8" />
          <stop offset="0.35" stopColor="#d8b36c" />
          <stop offset="0.7" stopColor="#a47838" />
          <stop offset="1" stopColor="#e6c47f" />
        </linearGradient>
        <linearGradient id={`${p}-rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c5720" />
          <stop offset="0.5" stopColor="#e6c886" />
          <stop offset="1" stopColor="#8f6829" />
        </linearGradient>
        <linearGradient id={`${p}-handL`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset="1" stopColor="#d9b56c" />
        </linearGradient>
        <linearGradient id={`${p}-handR`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b18640" />
          <stop offset="1" stopColor="#7d5820" />
        </linearGradient>
        <radialGradient id={`${p}-dial`} cx="0.4" cy="0.36" r="0.78">
          <stop className="watch-stop" offset="0" stopColor={d.stops[0]} />
          <stop className="watch-stop" offset="0.55" stopColor={d.stops[1]} />
          <stop className="watch-stop" offset="1" stopColor={d.stops[2]} />
        </radialGradient>
        <radialGradient id={`${p}-vignette`} cx="0" cy="0" r={f(reach)} gradientUnits="userSpaceOnUse">
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </radialGradient>
        <linearGradient id={`${p}-nacre`} gradientUnits="userSpaceOnUse" x1={f(-reach)} y1={f(-reach)} x2={f(reach)} y2={f(reach)}>
          <stop offset="0" stopColor="#ffd6e7" stopOpacity="0.6" />
          <stop offset="0.28" stopColor="#d6ecff" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#e8ffec" stopOpacity="0.45" />
          <stop offset="0.72" stopColor="#ffecd2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e2d6ff" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`${p}-nacre2`} gradientUnits="userSpaceOnUse" x1={f(reach)} y1={f(-reach)} x2={f(-reach)} y2={f(reach)}>
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.4" stopColor="#ffe3f0" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.62" stopColor="#dff3ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${p}-strass`} cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#e7edf3" />
          <stop offset="1" stopColor="#8e98a3" />
        </radialGradient>
        <radialGradient id={`${p}-saphir`} cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#9ab9ff" />
          <stop offset="0.5" stopColor="#1f3f9a" />
          <stop offset="1" stopColor="#0a1842" />
        </radialGradient>
        <radialGradient id={`${p}-bg`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#faf4ea" />
          <stop offset="0.6" stopColor="#efe3d1" />
          <stop offset="1" stopColor="#dfcdb3" />
        </radialGradient>
        <linearGradient id={`${p}-fadeGrad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.84" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${p}-fade`} maskUnits="userSpaceOnUse" x="-300" y="-340" width="600" height="680">
          <rect x="-300" y="-330" width="600" height="660" fill={`url(#${p}-fadeGrad)`} />
        </mask>
        {leather('cuir-caramel')}
        {leather('cuir-noir')}
        <pattern id={`${p}-mesh`} width="3" height="1.5" patternUnits="userSpaceOnUse">
          <rect width="3" height="0.75" fill="#fff6d8" opacity="0.3" />
          <rect y="0.75" width="3" height="0.75" fill="#5a3d12" opacity="0.16" />
        </pattern>
        <filter id={`${p}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={`${p}-drop`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="16" dy="24" stdDeviation="18" floodColor="#4a3215" floodOpacity="0.3" />
        </filter>
        <clipPath id={`${p}-dialClip`}>{dialClip}</clipPath>
      </defs>

      {framing !== 'stage' && <rect width="800" height="1000" fill={`url(#${p}-bg)`} />}
      <g transform={transform || undefined} filter={framing !== 'stage' ? `url(#${p}-drop)` : undefined}>
        {watch}
      </g>
    </svg>
  );
}
