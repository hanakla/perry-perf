// A method of a class that makes an object of a class declared after it, in loops that run after both.
import { Rows, Tag } from "./order-lib.ts";
class Vec { x: number; constructor(x: number) { this.x = x; } cell() { return new Cell(this.x); } next() { return Cell.step + this.x; } is(v: any) { return v instanceof Cell; } }
class Cell { static step = 1; v: number; constructor(v: number) { this.v = v; } get() { return this.v; } }
function chained(n: number): number { let s = 0; for (let i = 0; i < n; i++) { const a = new Vec(i & 7); const c = a.cell(); s += c.get(); } return s; }
function field(n: number): number { let s = 0; for (let i = 0; i < n; i++) { const a = new Vec(i & 7); s += a.cell().v; } return s; }
function statics(n: number): number { let s = 0; for (let i = 0; i < n; i++) { const a = new Vec(i & 7); s += a.next(); } return s; }
function tested(n: number): number { let s = 0; const c = new Cell(1); for (let i = 0; i < n; i++) { const a = new Vec(i & 7); s += a.is(c) ? 1 : 0; } return s; }
function imported(n: number): number { let s = 0; for (let i = 0; i < n; i++) { const r = new Rows(i & 7); const t = r.tag(); s += t.get(); } return s; }
function after(n: number): number { let s = 0; for (let i = 0; i < n; i++) { const t = new Tag(i & 7); const r = t.rows(); s += r.n; } return s; }
const N = 2_000_000; let sink = 0;
for (const [name, f] of [["chained", chained], ["field", field], ["statics", statics], ["instanceof", tested], ["imported", imported], ["imported, declared before", after]] as [string, (n: number) => number][]) {
  let best = Infinity;
  for (let r = 0; r < 10; r++) { const t = performance.now(); sink += f(N); best = Math.min(best, performance.now() - t); }
  console.log(`${name} ${((best * 1e6) / N).toFixed(3)} ns`);
}
console.log("sink", sink);
