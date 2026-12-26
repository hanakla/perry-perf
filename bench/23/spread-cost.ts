// Each row differs from another row by one step of a spread, so that the difference is the cost of the step.
const N = 1000;
let keep: any, sink = 0;
const from = (f: (i: number) => any) => Array.from({ length: N }, (_, i) => f(i));
class C2 { x: number; y: number; constructor(i: number) { this.x = i; this.y = 1; } }
class C8 { x: number; b = 1; c = 2; d = 3; e = 4; f = 5; g = 6; h = 7; constructor(i: number) { this.x = i; } }
const names = ["x", "b", "c", "d", "e", "f", "g", "h"];
const dynamic = (n: number) => (i: number) => { const o: any = {}; for (let k = 0; k < n; k++) o[names[k]] = i + k; return o; };
const s0 = from(() => ({}));
const s1 = from((i) => ({ x: i }));
const s2 = from((i) => ({ x: i, y: 1 }));
const s4 = from((i) => ({ x: i, b: 1, c: 2, d: 3 }));
const s8 = from((i) => ({ x: i, b: 1, c: 2, d: 3, e: 4, f: 5, g: 6, h: 7 }));
const s16 = from((i) => ({ x: i, b: 1, c: 2, d: 3, e: 4, f: 5, g: 6, h: 7, i: 8, j: 9, k: 10, l: 11, m: 12, n: 13, o: 14, p: 15 }));
const room = from((i) => ({ ...s2[i], x: i }));
const inst2 = from((i) => new C2(i)), inst8 = from((i) => new C8(i));
const dyn2 = from(dynamic(2)), dyn8 = from(dynamic(8));
const row = (s: any[], f: (o: any, i: number) => any) => () => { for (let i = 0; i < N; i++) keep = f(s[i], i); };
const rows: Record<string, () => void> = {
  "loop alone": row(s2, (o) => o),
  "{}": row(s2, () => ({})),
  "{z}": row(s2, (o, i) => ({ z: i })),
  "{x, y}": row(s2, (o, i) => ({ x: i, y: 1 })),
  "{...s} 0 keys": row(s0, (o) => ({ ...o })),
  "{...s} 1 key": row(s1, (o) => ({ ...o })),
  "{...s} 2 keys": row(s2, (o) => ({ ...o })),
  "{...s} 4 keys": row(s4, (o) => ({ ...o })),
  "{...s} 8 keys": row(s8, (o) => ({ ...o })),
  "{...s} 16 keys": row(s16, (o) => ({ ...o })),
  "{...s, x} 2 keys": row(s2, (o, i) => ({ ...o, x: i })),
  "{...s, x, y} 2 keys": row(s2, (o, i) => ({ ...o, x: i, y: i })),
  "{...s, z} 2 keys": row(s2, (o, i) => ({ ...o, z: i })),
  "{...s, z, w} 2 keys": row(s2, (o, i) => ({ ...o, z: i, w: i })),
  "{...s, z, w, v, u} 2 keys": row(s2, (o, i) => ({ ...o, z: i, w: i, v: i, u: i })),
  "{...s, z} 8 keys": row(s8, (o, i) => ({ ...o, z: i })),
  "{...s, z} 16 keys": row(s16, (o, i) => ({ ...o, z: i })),
  "{...room} 2 keys": row(room, (o) => ({ ...o })),
  "{...room, x} 2 keys": row(room, (o, i) => ({ ...o, x: i })),
  "{...room, z} 2 keys": row(room, (o, i) => ({ ...o, z: i })),
  "t = {...s}; t.x = i": row(s2, (o, i) => { const t = { ...o }; t.x = i; return t; }),
  "t = {...room}; t.z = i": row(room, (o, i) => { const t = { ...o }; t.z = i; return t; }),
  "t = {}; add 2 keys": row(s2, (o, i) => { const t: any = {}; keep = t; keep.x = i; keep.y = 1; return t; }),
  "t = {}; add 4 keys": row(s2, (o, i) => { const t: any = {}; keep = t; keep.x = i; keep.b = 1; keep.c = 2; keep.d = 3; return t; }),
  "{z, ...s} 0 keys": row(s0, (o, i) => ({ z: i, ...o })),
  "{z, ...undefined}": row(s0, (o, i) => ({ z: i, ...(i < 0 ? o : undefined) })),
  "{z, ...s} 1 key": row(s1, (o, i) => ({ z: i, ...o })),
  "{z, ...s} 2 keys": row(s2, (o, i) => ({ z: i, ...o })),
  "{z, ...s} 4 keys": row(s4, (o, i) => ({ z: i, ...o })),
  "{z, ...s} 8 keys": row(s8, (o, i) => ({ z: i, ...o })),
  "{z, ...s} 16 keys": row(s16, (o, i) => ({ z: i, ...o })),
  "{z, w, v, u, ...s} 2 keys": row(s2, (o, i) => ({ z: i, w: i, v: i, u: i, ...o })),
  "{x, y, ...s} 2 keys": row(s2, (o, i) => ({ x: i, y: i, ...o })),
  "{...s, ...s} 2 keys": row(s2, (o) => ({ ...o, ...o })),
  "{...s, ...s} 8 keys": row(s8, (o) => ({ ...o, ...o })),
  "assign({z}, s) 2 keys": row(s2, (o, i) => Object.assign({ z: i }, o)),
  "assign({z}, s) 8 keys": row(s8, (o, i) => Object.assign({ z: i }, o)),
  "{...class} 2 keys": row(inst2, (o) => ({ ...o })),
  "{...class} 8 keys": row(inst8, (o) => ({ ...o })),
  "{...class, z} 2 keys": row(inst2, (o, i) => ({ ...o, z: i })),
  "{...class, z, w} 2 keys": row(inst2, (o, i) => ({ ...o, z: i, w: i })),
  "{...class, z} 8 keys": row(inst8, (o, i) => ({ ...o, z: i })),
  "{z, ...class} 2 keys": row(inst2, (o, i) => ({ z: i, ...o })),
  "{...o[k]=v} 2 keys": row(dyn2, (o) => ({ ...o })),
  "{...o[k]=v} 8 keys": row(dyn8, (o) => ({ ...o })),
  "{...o[k]=v, z} 2 keys": row(dyn2, (o, i) => ({ ...o, z: i })),
  "{...o[k]=v, z, w} 2 keys": row(dyn2, (o, i) => ({ ...o, z: i, w: i })),
  "{...o[k]=v, z} 8 keys": row(dyn8, (o, i) => ({ ...o, z: i })),
  "{z, ...o[k]=v} 2 keys": row(dyn2, (o, i) => ({ z: i, ...o })),
  "t = {...o[k]=v}; t.z = i": row(dyn2, (o, i) => { const t = { ...o }; t.z = i; return t; }),
};
for (const name in rows) {
  const f = rows[name];
  for (let r = 0; r < 100; r++) f();
  let best = 1e9; const end = performance.now() + 120;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) f(); best = Math.min(best, (performance.now() - t) * 1e6 / (10 * N)); }
  sink += Object.keys(keep).length;
  console.log(name.padEnd(30) + " " + best.toFixed(2) + " ns");
}
if (sink < 0) console.log(sink);
