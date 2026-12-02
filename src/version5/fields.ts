/**
 * Stroke fields for Version 5. One angle function per pattern, shared by the
 * page frontmatter (first paint) and the client script (animation), so the
 * server-rendered frame is exactly frame zero of the motion.
 * x and y are in -1..1, t is seconds; the result is an angle in radians.
 */
export type Kind = 'wave' | 'ring' | 'radial' | 'fan' | 'swirl' | 'mix' | 'burst' | 'scatter' | 'orbit' | 'foot';

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const angle = (kind: Kind, x: number, y: number, t: number): number => {
  const r = Math.hypot(x, y);
  switch (kind) {
    case 'wave':
      return Math.sin(x * 3 + t * 0.6) * Math.cos(y * 3 - t * 0.4) * 1.6;
    case 'ring':
      return r < 0.55 + 0.12 * Math.sin(t * 0.5) ? Math.atan2(y, x) + Math.PI / 2 : 0.18 * Math.sin(t * 0.8 + x * 4);
    case 'radial':
      return Math.atan2(y, x) + 0.4 * Math.sin(t * 0.5 + r * 4);
    case 'fan':
      return y > 0.12 * Math.sin(t * 0.4) ? Math.atan2(y - 1, x - 0.45 * Math.sin(t * 0.3)) : 0.12 * Math.sin(t * 0.7 + x * 3);
    case 'swirl':
      return Math.atan2(y, x) + Math.PI / 2 + r * (1 + 0.7 * Math.sin(t * 0.4));
    case 'mix':
      return Math.sin((x + y) * 2.4 + t * 0.5) * 0.9 + (x > 0.2 ? Math.atan2(y - 0.4, x - 0.6) : 0);
    case 'burst':
      return Math.atan2(y, x) + t * 0.25;
    case 'scatter': {
      const h = hash(x, y);
      return h * Math.PI + Math.sin(t * 1.3 + h * 20) * 0.6;
    }
    case 'orbit':
      return Math.atan2(y, x) + Math.PI / 2 + 0.25 * Math.sin(t * 0.8 - r * 5);
    case 'foot':
      return Math.atan2(y - 0.1, x - 0.2) + Math.PI / 2 + 0.3 * Math.sin(t * 0.4 + r * 3);
  }
};

/** Which cells a pattern draws. Seeded by position only, so server and client agree. */
export const keep = (kind: Kind, x: number, y: number): boolean => {
  const r = Math.hypot(x, y);
  switch (kind) {
    case 'burst':
      return r > 0.2 && r < 0.95;
    case 'scatter':
      return (Math.hypot(x + 0.35, y + 0.35) < 0.5 || Math.hypot(x - 0.4, y - 0.3) < 0.48) && hash(y, x) > 0.35;
    case 'orbit':
      return r < 0.95;
    case 'foot':
      return Math.hypot(x - 0.2, y - 0.1) > 0.12;
    default:
      return true;
  }
};

/** Static SVG for a field: horizontal strokes rotated into place, one per kept cell. */
export const fieldSvg = (kind: Kind, n: number, len = 0.62): string => {
  const step = 100 / n;
  const half = (step * len) / 2;
  let out = '';
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const x = ((c + 0.5) / n) * 2 - 1;
      const y = ((r + 0.5) / n) * 2 - 1;
      if (!keep(kind, x, y)) continue;
      const cx = (c + 0.5) * step;
      const cy = (r + 0.5) * step;
      const deg = (angle(kind, x, y, 0) * 180) / Math.PI;
      const shim = hash(x * 3.1, y * 1.7) > 0.9 ? ` class="shim" style="animation-delay:-${(hash(y, x) * 3).toFixed(2)}s"` : '';
      out += `<line${shim} data-p="${x.toFixed(3)},${y.toFixed(3)},${cx.toFixed(2)},${cy.toFixed(2)}" x1="${(cx - half).toFixed(2)}" y1="${cy.toFixed(2)}" x2="${(cx + half).toFixed(2)}" y2="${cy.toFixed(2)}" transform="rotate(${deg.toFixed(1)} ${cx.toFixed(2)} ${cy.toFixed(2)})"/>`;
    }
  return `<svg class="glyph" data-field="${kind}" viewBox="0 0 100 100" aria-hidden="true">${out}</svg>`;
};
