/**
 * Version 1B artwork: small isometric slabs built from unit cells, drawn as SVG
 * at compile time. They stand in for the floating blocks in the closing
 * sections and the step markers in the "approach" story.
 */
const C = 0.866;

export const shapes = {
  l: [[0, 0], [1, 0], [2, 0], [2, 1]],
  t: [[0, 0], [1, 0], [2, 0], [1, 1]],
  s: [[0, 0], [1, 0], [1, 1], [2, 1]],
  plus: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
  bar: [[0, 0], [1, 0]],
  step: [[0, 0], [1, 0], [1, 1]],
  one: [[0, 0]],
} satisfies Record<string, number[][]>;

export type Shape = keyof typeof shapes;

const tones = {
  mint: { top: '#8df2bd', left: '#3fd68a', right: '#22b46e' },
  pine: { top: '#1f6b52', left: '#134a39', right: '#0c3327' },
  paper: { top: '#ffffff', left: '#e3e9e5', right: '#cfd8d3' },
};

export type Tone = keyof typeof tones;

/** Returns an inline SVG string for the given shape. `h` is the slab height in cells. */
export function block(shape: Shape, tone: Tone = 'mint', h = 0.5, u = 40): string {
  const cells = [...shapes[shape]].sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  const col = tones[tone];
  const P = (x: number, y: number, z = 0) => [(x - y) * C * u, (x + y) * 0.5 * u - z * u];
  const xs: number[] = [];
  const ys: number[] = [];
  const poly = (pts: number[][], fill: string) => {
    pts.forEach(([x, y]) => {
      xs.push(x);
      ys.push(y);
    });
    const d = pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${d}" fill="${fill}" stroke="${fill}" stroke-width=".8" stroke-linejoin="round"/>`;
  };
  let out = '';
  for (const [x, y] of cells) {
    out += poly([P(x, y + 1, h), P(x + 1, y + 1, h), P(x + 1, y + 1), P(x, y + 1)], col.left);
    out += poly([P(x + 1, y + 1, h), P(x + 1, y, h), P(x + 1, y), P(x + 1, y + 1)], col.right);
    out += poly([P(x, y, h), P(x + 1, y, h), P(x + 1, y + 1, h), P(x, y + 1, h)], col.top);
  }
  const minX = Math.min(...xs) - 1;
  const minY = Math.min(...ys) - 1;
  const w = Math.max(...xs) - minX + 1;
  const hh = Math.max(...ys) - minY + 1;
  return `<svg viewBox="${minX.toFixed(1)} ${minY.toFixed(1)} ${w.toFixed(1)} ${hh.toFixed(1)}" aria-hidden="true" focusable="false">${out}</svg>`;
}
