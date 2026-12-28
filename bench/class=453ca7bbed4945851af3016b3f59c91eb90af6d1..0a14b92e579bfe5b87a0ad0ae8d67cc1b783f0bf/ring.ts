// The class comes from a module that imports this one back.
import { Point, make, early } from "./ring-owner.ts";
export function created(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Point(i & 7).x; return s; }
export function scales(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += Point.scale; return s; }
export function calls(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(i & 7).x; return s; }
const N = 1_000_000; let sink = 0;
for (const [name, f] of [["imported new", created], ["imported static read", scales], ["function of the other module", calls]] as [string, (n: number) => number][]) {
  let best = Infinity;
  for (let r = 0; r < 8; r++) { const t = performance.now(); sink += f(N); best = Math.min(best, performance.now() - t); }
  console.log(`${name} ${((best * 1e6) / N).toFixed(3)} ns`);
}
console.log("sink", sink, early);
