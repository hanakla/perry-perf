// A method that makes objects of a class declared after its own, in a callback, in loops that run after both.
class List {
  xs: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
  mapped() { return this.xs.map((x) => new Item(x)); }
  each(into: Item[]) { this.xs.forEach((x, i) => { into[i] = new Item(x); }); return into; }
  kept() { return this.xs.filter((x) => new Item(x).v > Item.low); }
}
class Item { static low = 4; v: number; constructor(v: number) { this.v = v; } }
const list = new List(); const into: Item[] = [];
function map(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += list.mapped()[i & 7].v; return s; }
function forEach(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += list.each(into)[i & 7].v; return s; }
function filter(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += list.kept().length; return s; }
function make(xs: number[]) { return xs.map((x) => new Item(x)); }
function copied(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(list.xs)[i & 7].v; return s; }
const N = 200_000; let sink = 0;
for (const [name, f] of [["map", map], ["forEach", forEach], ["filter", filter], ["map in a function", copied]] as [string, (n: number) => number][]) {
  let best = Infinity;
  for (let r = 0; r < 10; r++) { const t = performance.now(); sink += f(N); best = Math.min(best, performance.now() - t); }
  console.log(`${name} ${((best * 1e6) / N).toFixed(2)} ns`);
}
console.log("sink", sink);
