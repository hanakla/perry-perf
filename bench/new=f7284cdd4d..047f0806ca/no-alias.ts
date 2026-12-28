// A module that calls the builtins by their own names.
interface Item { id: number; name: string; tags: string[]; price: number }
class Store {
  items = new Map<number, Item>();
  add(item: Item) { this.items.set(item.id, item); return this; }
  total() { let t = 0; for (const item of this.items.values()) t += item.price; return t; }
}
const store = new Store();
for (let i = 0; i < 50; i++) store.add({ id: i, name: "item" + i, tags: ["a", "b"], price: i * 1.5 });
const LIMIT = 20;
let calls = 0;
function names() { calls++; return [...store.items.values()].filter((x) => x.price > LIMIT).map((x) => x.name).join().length; }
function fields() { return Object.keys(store.items.get(3)!).length + (Array.isArray(store.items.get(4)!.tags) ? 1 : 0); }
function clamp(v: number) { return Math.max(0, Math.min(LIMIT, v)); }
function parse(s: string) { return new URL(s).pathname.length; }
// Prints the time of one call of each form: the best of several short batches.
const forms: [string, number, (n: number) => number][] = [];
function form(name: string, n: number, run: (n: number) => number) { forms.push([name, n, run]); }
function report() {
  for (const [name, n, run] of forms) {
    let best = Infinity;
    for (let r = 0; r < 12; r++) {
      const start = performance.now();
      const got = run(n);
      best = Math.min(best, performance.now() - start);
      if (r === 0) console.log("sink", name, got);
    }
    console.log(`${name} ${((best * 1e6) / n).toFixed(3)} ns`);
  }
}
form("map values, filter, map, join", 1000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += names(); return t; });
form("method over a Map", 5000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += store.total(); return t; });
form("Object.keys, Array.isArray", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += fields(); return t; });
form("Math.max, Math.min", 1000000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += clamp(i); return t; });
form("new URL", 2000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += parse("http://a.b/cd"); return t; });
report();
