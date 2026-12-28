import { MARK_PATHS } from "@/lib/brand";

/**
 * The shapes the home page's 3D blocks move between. Each formation places the same N blocks:
 * a position, a size, an orientation and how lit (lime) the block is. Everything is computed
 * once at start-up and lives on the GPU, so scrolling costs no JavaScript per block.
 */
export interface Formation {
  /** x, y, z, lit (0 to 1) */
  a: Float32Array;
  /** width, height, depth, phase (0 to 1, used by the running pulse) */
  b: Float32Array;
  /** orientation as a quaternion */
  q: Float32Array;
}

export type FormationName = "dust" | "mark" | "data" | "layers" | "core" | "cloud" | "run";

const TAU = Math.PI * 2;

/** Small seeded generator, so the scene is identical on every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Quat = [number, number, number, number];
const IDENTITY: Quat = [0, 0, 0, 1];

function axisAngle(x: number, y: number, z: number, angle: number): Quat {
  const l = Math.hypot(x, y, z) || 1;
  const s = Math.sin(angle / 2) / l;
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
}

/** The rotation that turns +z to face `d`. */
function facing(dx: number, dy: number, dz: number): Quat {
  const l = Math.hypot(dx, dy, dz) || 1;
  const z = dz / l;
  if (z < -0.9999) return [1, 0, 0, 0];
  const q: Quat = [-dy / l, dx / l, 0, 1 + z];
  const n = Math.hypot(...q);
  return [q[0] / n, q[1] / n, 0, q[3] / n];
}

class Builder {
  a: Float32Array;
  b: Float32Array;
  q: Float32Array;
  i = 0;
  constructor(readonly n: number) {
    this.a = new Float32Array(n * 4);
    this.b = new Float32Array(n * 4);
    this.q = new Float32Array(n * 4);
  }
  get left() {
    return this.n - this.i;
  }
  add(x: number, y: number, z: number, sx: number, sy: number, sz: number, lit = 0, phase = 0, q: Quat = IDENTITY) {
    if (this.i >= this.n) return;
    const o = this.i++ * 4;
    this.a.set([x, y, z, lit], o);
    this.b.set([sx, sy, sz, phase], o);
    this.q.set(q, o);
  }
  /** Fills what is left with fine floating dust around the shape. */
  dust(rand: () => number, radius: number, size = 0.05) {
    while (this.left > 0) {
      const u = rand() * 2 - 1;
      const t = rand() * TAU;
      const r = radius * (0.55 + 0.75 * rand());
      const k = Math.sqrt(1 - u * u);
      const s = size * (0.4 + rand());
      this.add(r * k * Math.cos(t) * 1.25, r * u * 0.85, r * k * Math.sin(t), s, s, s, rand() < 0.06 ? 0.9 : 0, rand());
    }
  }
  done(): Formation {
    return { a: this.a, b: this.b, q: this.q };
  }
}

/** The brand paths are straight-edged ("M x y x y … Z", with H/V shorthands), so they reduce to polygons. */
function polygons(path: string): number[][][] {
  return path
    .split("Z")
    .filter(Boolean)
    .map((sub) => {
      const pts: number[][] = [];
      let x = 0;
      let y = 0;
      for (const [, cmd, body] of sub.matchAll(/([MLHV])([^MLHV]*)/g)) {
        const nums = (body.match(/-?[\d.]+/g) ?? []).map(Number);
        if (cmd === "H") for (const v of nums) pts.push([(x = v), y]);
        else if (cmd === "V") for (const v of nums) pts.push([x, (y = v)]);
        else for (let i = 0; i + 1 < nums.length; i += 2) pts.push([(x = nums[i]), (y = nums[i + 1])]);
      }
      return pts;
    });
}

function inside(poly: number[][], x: number, y: number) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const MARK_W = 661;
const MARK_H = 523;

/** Grid cells covered by the Zaiphr mark, and whether each belongs to the lime slash. */
function markCells(cols: number) {
  const brackets = polygons(MARK_PATHS.brackets);
  const slash = polygons(MARK_PATHS.slash);
  const pitch = MARK_W / cols;
  const rows = Math.round(MARK_H / pitch);
  const cells: { c: number; r: number; lit: boolean }[] = [];
  const probe = [0.25, 0.75];
  const covers = (polys: number[][][], c: number, r: number) => {
    let hits = 0;
    for (const px of probe) for (const py of probe) if (polys.some((p) => inside(p, (c + px) * pitch, (r + py) * pitch))) hits++;
    return hits >= 2;
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const lit = covers(slash, c, r);
      if (lit || covers(brackets, c, r)) cells.push({ c, r, lit });
    }
  return { cells, rows };
}

function mark(n: number): Formation {
  const rand = rng(11);
  const depth = 3;
  let cols = 60;
  let grid = markCells(cols);
  // Jump close to the finest grid the blocks can fill, then step down to it.
  const spare = (n * 0.88) / (grid.cells.length * depth);
  if (spare < 1) grid = markCells((cols = Math.ceil(cols * Math.sqrt(spare)) + 1));
  while (cols > 16 && grid.cells.length * depth > n * 0.88) grid = markCells(--cols);
  const width = 7.4;
  const p = width / cols;
  const b = new Builder(n);
  for (let l = 0; l < depth; l++)
    for (const { c, r, lit } of grid.cells) {
      const s = p * 0.86;
      // The lit slash stands a little proud of the brackets.
      const relief = l === 0 && rand() < (lit ? 0.14 : 0.3) ? p * (0.2 + rand() * (lit ? 0.6 : 1)) : 0;
      const z = ((depth - 1) / 2 - l) * p + (lit ? p * 1.6 : 0) + relief;
      b.add((c - cols / 2 + 0.5) * p, (grid.rows / 2 - r - 0.5) * p, z, s, s, s, lit ? 1 : 0, (c + r) / (cols + grid.rows));
    }
  b.dust(rand, 4.6, 0.055);
  return b.done();
}

/** Loose papers, rows and records drifting in a deep field: a few large pieces among fine ones. */
function data(n: number): Formation {
  const rand = rng(23);
  const b = new Builder(n);
  const bell = () => (rand() + rand() + rand()) / 1.5 - 1; // -1 to 1, denser in the middle
  while (b.left > 0) {
    const x = bell() * 7.4;
    const y = bell() * 5.4;
    const z = -9 + rand() * 12;
    const q = axisAngle(rand() - 0.5, rand() - 0.5, rand() - 0.5, rand() * TAU);
    const kind = rand();
    const lit = rand() < 0.035 ? 1 : 0;
    if (kind < 0.07) b.add(x, y, z, 0.5, 0.66, 0.02, lit, rand(), q);
    else if (kind < 0.2) b.add(x, y, z, 0.035, 0.035, 0.3 + rand() * 0.7, lit, rand(), q);
    else {
      const s = 0.03 + Math.pow(rand(), 3) * 0.26;
      b.add(x, y, z, s, s, s, lit, rand(), q);
    }
  }
  return b.done();
}

/** The same records, filed: stacked sheets joined by lit columns. */
function layers(n: number): Formation {
  const rand = rng(37);
  const plates = 5;
  const g = Math.floor(Math.sqrt((n * 0.94) / plates));
  const w = 5.6;
  const p = w / g;
  const gap = 1.12;
  const b = new Builder(n);
  const joins = Array.from({ length: 7 }, () => [Math.floor(rand() * g), Math.floor(rand() * g)]);
  for (const [c, r] of joins) b.add((c - g / 2 + 0.5) * p, 0, (r - g / 2 + 0.5) * p, p * 0.24, gap * (plates - 1), p * 0.24, 1, rand());
  for (let l = 0; l < plates; l++)
    for (let r = 0; r < g; r++)
      for (let c = 0; c < g; c++) {
        const joined = joins.some(([jc, jr]) => jc === c && jr === r);
        const near = joins.some(([jc, jr]) => (jc === c || jr === r) && rand() < 0.1);
        b.add(
          (c - g / 2 + 0.5) * p,
          (l - (plates - 1) / 2) * gap,
          (r - g / 2 + 0.5) * p,
          p * 0.84,
          rand() < 0.12 ? 0.05 + rand() * 0.16 : 0.05,
          p * 0.84,
          joined ? 1 : near ? 0.55 : 0,
          (c + r) / (2 * g),
        );
      }
  b.dust(rand, 4.4);
  return b.done();
}

/** Smooth bumps over a sphere, -1 to 1. */
const terrain = (x: number, y: number, z: number) =>
  (Math.sin(2.7 * x + 1.3 * y + 0.4) * Math.cos(2.3 * y - 1.7 * z + 1.1) + 0.6 * Math.sin(4.9 * z + 3.1 * x - 0.8) * Math.cos(4.1 * y + 1.9)) / 1.6;

/** Blocks standing on a sphere. `relief` raises and sinks them like terrain, opening gaps to what is inside. */
function sphere(b: Builder, rand: () => number, count: number, radius: number, fill: number, relief: number, lit: (h: number) => number) {
  const s = Math.sqrt((4 * Math.PI * radius * radius) / count) * fill;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const k = Math.sqrt(1 - y * y);
    const t = golden * i;
    const x = Math.cos(t) * k;
    const z = Math.sin(t) * k;
    const h = relief ? terrain(x, y, z) : 0;
    const sunk = relief && h < -0.12;
    const size = sunk ? s * 0.34 : s;
    const tall = sunk ? size : s * (0.7 + relief * Math.max(h, 0) * (2.2 + rand() * 1.6));
    const r = radius * (sunk ? 0.965 : 1) + tall / 2;
    b.add(x * r, y * r, z * r, size, size, tall, lit(h), (Math.atan2(z, x) / TAU + 1.5 + y * 0.35) % 1, facing(x, y, z));
  }
}

/** A trained model: a shell with relief around a lit core, and one ring in orbit. */
function core(n: number): Formation {
  const rand = rng(53);
  const b = new Builder(n);
  sphere(b, rand, Math.floor(n * 0.62), 2.45, 0.8, 1, (h) => (h > 0.8 || (h < -0.12 && rand() < 0.16) ? 1 : 0));
  sphere(b, rand, Math.floor(n * 0.13), 1.5, 0.92, 0, () => 1);
  const ring = Math.floor(n * 0.17);
  for (let i = 0; i < ring; i++) {
    const t = (i / ring) * TAU;
    const r = 3.75 + (i % 3) * 0.13;
    const s = 0.045 + rand() * 0.055;
    b.add(Math.cos(t) * r, Math.sin(t) * r * 0.3, Math.sin(t) * r * 0.954, s, s, s, i % 23 === 0 ? 1 : 0, i / ring);
  }
  b.dust(rand, 4.3);
  return b.done();
}

/** The same model inside a frame: your cloud, your perimeter. */
function cloud(n: number): Formation {
  const rand = rng(71);
  const b = new Builder(n);
  const h = 2.55;
  const per = Math.floor((n * 0.34) / 12);
  const s = ((2 * h) / per) * 0.8;
  for (let e = 0; e < 12; e++) {
    const axis = Math.floor(e / 4);
    const u = e % 2 ? h : -h;
    const v = e % 4 > 1 ? h : -h;
    for (let i = 0; i < per; i++) {
      const t = ((i + 0.5) / per) * 2 - 1;
      const p: [number, number, number] = axis === 0 ? [t * h, u, v] : axis === 1 ? [u, t * h, v] : [u, v, t * h];
      const corner = Math.abs(t) > 0.86;
      const k = corner ? 0.13 : 0.075;
      b.add(...p, axis === 0 ? s : k, axis === 1 ? s : k, axis === 2 ? s : k, corner ? 1 : 0, i / per);
    }
  }
  // Faint dotted walls on the three far faces.
  const g = Math.floor(Math.sqrt((n * 0.17) / 3));
  for (let f = 0; f < 3; f++)
    for (let i = 0; i < g * g; i++) {
      const u = (((i % g) + 0.5) / g) * 2 * h - h;
      const v = ((Math.floor(i / g) + 0.5) / g) * 2 * h - h;
      const p: [number, number, number] = f === 0 ? [u, v, -h] : f === 1 ? [-h, u, v] : [u, -h, v];
      b.add(...p, 0.05, 0.05, 0.05, 0, rand());
    }
  sphere(b, rand, Math.floor(n * 0.33), 1.35, 0.8, 0.8, (h) => (h > 0.8 ? 1 : 0));
  sphere(b, rand, Math.floor(n * 0.07), 0.8, 0.95, 0, () => 1);
  b.dust(rand, 4.2, 0.035);
  return b.done();
}

/** Work going round: three tilted rings with light running along them. */
function run(n: number): Formation {
  const rand = rng(97);
  const b = new Builder(n);
  const rings = [
    { r: 3.4, share: 0.42, wide: 5, tx: 1.2, tz: 0.2 },
    { r: 2.45, share: 0.28, wide: 5, tx: 0.55, tz: -0.75 },
    { r: 1.55, share: 0.14, wide: 4, tx: 1.85, tz: 0.85 },
  ];
  for (const { r, share, wide, tx, tz } of rings) {
    const per = Math.floor((n * share) / wide);
    const len = (TAU * r) / per;
    const cxs = Math.cos(tx);
    const sxs = Math.sin(tx);
    const czs = Math.cos(tz);
    const szs = Math.sin(tz);
    for (let w = 0; w < wide; w++)
      for (let i = 0; i < per; i++) {
        const t = ((i + (w % 2) * 0.5) / per) * TAU;
        const x0 = Math.cos(t) * r;
        const y0 = Math.sin(t) * r;
        const z0 = (w - (wide - 1) / 2) * 0.155;
        // Tilt about x, then z.
        const y1 = y0 * cxs - z0 * sxs;
        const z1 = y0 * sxs + z0 * cxs;
        const x2 = x0 * czs - y1 * szs;
        const y2 = x0 * szs + y1 * czs;
        const nx = Math.cos(t);
        const ny = Math.sin(t) * cxs;
        b.add(x2, y2, z1, Math.min(0.135, len * 0.8), Math.min(0.135, len * 0.8), 0.1 + (i % 7 === 0 ? 0.16 : 0), 0, t / TAU, facing(nx * czs - ny * szs, nx * szs + ny * czs, Math.sin(t) * sxs));
      }
  }
  sphere(b, rand, Math.floor(n * 0.09), 0.62, 0.92, 0, () => 1);
  b.dust(rand, 4.5, 0.045);
  return b.done();
}

function dust(n: number): Formation {
  const rand = rng(5);
  const b = new Builder(n);
  while (b.left > 0) {
    const s = 0.02 + rand() * 0.07;
    b.add((rand() - 0.5) * 24, (rand() - 0.5) * 14, -10 + rand() * 18, s, s, s, rand() < 0.1 ? 1 : 0, rand(), axisAngle(rand() - 0.5, rand() - 0.5, rand() - 0.5, rand() * TAU));
  }
  return b.done();
}

export function buildFormations(n: number): Record<FormationName, Formation> {
  return { dust: dust(n), mark: mark(n), data: data(n), layers: layers(n), core: core(n), cloud: cloud(n), run: run(n) };
}

/** Four random numbers per block: stagger, and an axis to tumble around. */
export function buildSeeds(n: number) {
  const rand = rng(131);
  return Float32Array.from({ length: n * 4 }, () => rand());
}

/** A unit cube with its edges cut, as flat-shaded triangles. `chamfer` 0 gives a plain cube. */
export function blockGeometry(chamfer: number) {
  const position: number[] = [];
  const normal: number[] = [];
  const h = 0.5;
  const k = h - chamfer;
  const poly = (pts: number[][], nx: number, ny: number, nz: number) => {
    const l = Math.hypot(nx, ny, nz);
    const [a, b, c] = pts;
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const facingOut = (u[1] * v[2] - u[2] * v[1]) * nx + (u[2] * v[0] - u[0] * v[2]) * ny + (u[0] * v[1] - u[1] * v[0]) * nz > 0;
    const o = facingOut ? pts : [...pts].reverse();
    for (let i = 1; i + 1 < o.length; i++)
      for (const p of [o[0], o[i], o[i + 1]]) {
        position.push(p[0], p[1], p[2]);
        normal.push(nx / l, ny / l, nz / l);
      }
  };
  const at = (axis: number, v0: number, v1: number, v2: number) => {
    const p = [0, 0, 0];
    p[axis] = v0;
    p[(axis + 1) % 3] = v1;
    p[(axis + 2) % 3] = v2;
    return p;
  };
  for (let ax = 0; ax < 3; ax++)
    for (const s of [-1, 1]) {
      const face = at(ax, s, 0, 0);
      poly([at(ax, s * h, -k, -k), at(ax, s * h, k, -k), at(ax, s * h, k, k), at(ax, s * h, -k, k)], face[0], face[1], face[2]);
      if (!chamfer) continue;
      // The edge between this face and the next axis' face.
      for (const t of [-1, 1]) {
        const e = at(ax, s, t, 0);
        poly([at(ax, s * h, t * k, -k), at(ax, s * k, t * h, -k), at(ax, s * k, t * h, k), at(ax, s * h, t * k, k)], e[0], e[1], e[2]);
      }
    }
  if (chamfer)
    for (const x of [-1, 1])
      for (const y of [-1, 1]) for (const z of [-1, 1]) poly([[x * h, y * k, z * k], [x * k, y * h, z * k], [x * k, y * k, z * h]], x, y, z);
  return { position: new Float32Array(position), normal: new Float32Array(normal) };
}
