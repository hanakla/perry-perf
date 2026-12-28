// One function per way to read a class. Each is first called before the class is declared, where it throws, and then in a loop.
const N = 1_000_000; let sink = 0;
const forms: [string, (n: number) => number][] = [["extends", heritage], ["static read", staticRead], ["static call", staticCall], ["const new", constNew], ["const static read", constRead], ["closure new", closureNew], ["closure static read", closureRead], ["typeof", kind]];
let thrown = 0; for (const [, f] of forms) try { f(1); } catch { thrown++; }
class Point { static scale = 3; static twice(n: number) { return n * 2; } x: number; constructor(x: number) { this.x = x; } }
const Size = class { static unit = 2; w: number; constructor(w: number) { this.w = w; } };
function heritage(n: number): number { let s = 0; for (let i = 0; i < n; i++) { class Pixel extends Point { y = 1; } s += new Pixel(i & 7).x; } return s; }
function staticRead(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += Point.scale; return s; }
function staticCall(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += Point.twice(i & 7); return s; }
function constNew(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Size(i & 7).w; return s; }
function constRead(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += Size.unit; return s; }
function closureNew(n: number): number { const make = (i: number) => new Point(i & 7).x; let s = 0; for (let i = 0; i < n; i++) s += make(i); return s; }
function closureRead(n: number): number { const read = (i: number) => Point.scale + i; let s = 0; for (let i = 0; i < n; i++) s += read(i & 7); return s; }
function kind(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += typeof Point === "function" ? 1 : 0; return s; }
for (const [name, f] of forms) {
  const count = name === "extends" ? N / 20 : N; let best = Infinity;
  for (let r = 0; r < 8; r++) { const t = performance.now(); sink += f(count); best = Math.min(best, performance.now() - t); }
  console.log(`${name} ${((best * 1e6) / count).toFixed(3)} ns`);
}
console.log("sink", sink, thrown);
